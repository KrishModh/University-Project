import os
import urllib.parse
import psycopg
from psycopg import sql
from flask import Flask
from sqlalchemy import inspect, text

from ..extensions import db
from ..services.seed_data import ensure_default_admin


def _create_db_if_not_exists(db_uri: str) -> None:
    """Parses the DB URI and creates the database if it does not already exist."""
    parsed = urllib.parse.urlparse(db_uri)
    db_name = parsed.path.lstrip('/')
    if not db_name:
        return

    conn_params = {
        'host': parsed.hostname,
        'port': parsed.port or 5432,
        'user': parsed.username,
        'password': parsed.password,
        'dbname': 'postgres',
        'autocommit': True,
    }

    try:
        with psycopg.connect(**conn_params) as conn:
            with conn.cursor() as cur:
                cur.execute("SELECT 1 FROM pg_database WHERE datname = %s", (db_name,))
                if not cur.fetchone():
                    print(f"Database '{db_name}' not found. Creating...")
                    cur.execute(sql.SQL("CREATE DATABASE {}").format(sql.Identifier(db_name)))
                    print(f"Database '{db_name}' created successfully.")
    except Exception as e:
        print(f"Notice: Could not ensure database exists: {e}")


def setup_database(app: Flask) -> None:
    """Ensures active auth tables exist and default admin from .env is synced."""
    lock_file = os.path.join(app.instance_path or '/tmp', 'brewsync_db_setup.lock')
    os.makedirs(os.path.dirname(lock_file), exist_ok=True)

    f = open(lock_file, 'w')
    try:
        try:
            import fcntl
            fcntl.lockf(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except ImportError:
            import msvcrt
            msvcrt.locking(f.fileno(), msvcrt.LK_NBLCK, 1)

        with app.app_context():
            _create_db_if_not_exists(app.config['SQLALCHEMY_DATABASE_URI'])
            db.create_all()
            _ensure_user_auth_columns()
            _ensure_forgot_password_columns()
            ensure_default_admin(
                admin_email=app.config.get('DEFAULT_ADMIN_EMAIL'),
                admin_password=app.config.get('DEFAULT_ADMIN_PASSWORD'),
            )
    except (OSError, IOError):
        print("Another process is running DB setup. Skipping in this worker.")
    finally:
        try:
            import fcntl
            fcntl.lockf(f, fcntl.LOCK_UN)
        except ImportError:
            import msvcrt
            f.seek(0)
            msvcrt.locking(f.fileno(), msvcrt.LK_UNLCK, 1)
        f.close()


def _ensure_user_auth_columns():
    inspector = inspect(db.engine)
    try:
        columns = {column['name'] for column in inspector.get_columns('users')}
    except Exception:
        return

    statements = []
    if 'is_verified' not in columns:
        statements.append("ALTER TABLE users ADD COLUMN is_verified BOOLEAN NOT NULL DEFAULT false")
    if 'otp_code' not in columns:
        statements.append("ALTER TABLE users ADD COLUMN otp_code VARCHAR(6)")
    if 'otp_expiry' not in columns:
        statements.append("ALTER TABLE users ADD COLUMN otp_expiry TIMESTAMP WITH TIME ZONE")

    for statement in statements:
        db.session.execute(text(statement))
    if statements:
        db.session.commit()


def _ensure_forgot_password_columns():
    inspector = inspect(db.engine)

    for table_name in ('users', 'kitchen_users'):
        try:
            columns = {column['name'] for column in inspector.get_columns(table_name)}
        except Exception:
            continue

        statements = []
        if 'reset_otp_hash' not in columns:
            statements.append(f"ALTER TABLE {table_name} ADD COLUMN reset_otp_hash VARCHAR(255)")
        if 'reset_otp_expiry' not in columns:
            statements.append(f"ALTER TABLE {table_name} ADD COLUMN reset_otp_expiry TIMESTAMP WITH TIME ZONE")
        if 'reset_otp_verified' not in columns:
            statements.append(f"ALTER TABLE {table_name} ADD COLUMN reset_otp_verified BOOLEAN NOT NULL DEFAULT false")
        if table_name == 'kitchen_users':
            if 'phone' not in columns:
                statements.append("ALTER TABLE kitchen_users ADD COLUMN phone VARCHAR(24)")
            if 'profile_image_url' not in columns:
                statements.append("ALTER TABLE kitchen_users ADD COLUMN profile_image_url VARCHAR(500)")

        for stmt in statements:
            db.session.execute(text(stmt))
        if statements:
            db.session.commit()
