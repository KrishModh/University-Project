from flask import Flask, jsonify
from .config.settings import Config
from .extensions import cors, db, jwt, migrate
from .routes.auth_routes import auth_bp
from .routes.kitchen_auth_routes import kitchen_auth_bp
from .services.seed_data import ensure_default_admin


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    cors.init_app(app, resources={r'/api/*': {'origins': app.config['CORS_ORIGINS']}})

    # Active authentication endpoints (PostgreSQL + JWT)
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(kitchen_auth_bp, url_prefix='/api/kitchen/auth')

    register_error_handlers(app)
    register_jwt_handlers()

    from .utils.db_setup import setup_database
    setup_database(app)

    @app.get('/api/health')
    def health_check():
        return jsonify({'status': 'healthy', 'service': 'brewsync-api'})

    @app.cli.command('seed')
    def seed_command():
        ensure_default_admin(
            app.config.get('DEFAULT_ADMIN_EMAIL'),
            app.config.get('DEFAULT_ADMIN_PASSWORD'),
        )
        print('BrewSync default admin ensured.')

    return app


def register_error_handlers(app):
    @app.errorhandler(404)
    def not_found(_error):
        return jsonify({'message': 'The requested resource was not found.'}), 404

    @app.errorhandler(500)
    def internal_error(_error):
        db.session.rollback()
        return jsonify({'message': 'An unexpected server error occurred.'}), 500


def register_jwt_handlers():
    @jwt.expired_token_loader
    def expired_token(_header, _payload):
        return jsonify({'message': 'Your session has expired. Please sign in again.'}), 401

    @jwt.invalid_token_loader
    def invalid_token(_reason):
        return jsonify({'message': 'Invalid authentication token.'}), 401

    @jwt.unauthorized_loader
    def missing_token(_reason):
        return jsonify({'message': 'Authentication is required.'}), 401
