from ..extensions import db
from ..models import Employee, User, UserRole


def ensure_default_admin(admin_email=None, admin_password=None):
    """Ensure the default admin user from .env exists and matches configured credentials."""
    email = (admin_email or 'admin@velluto.com').strip().lower()
    password = admin_password or 'admin123'

    admin = User.query.filter_by(email=email).first()
    if not admin:
        print(f"Creating default admin account: {email}")
        admin = User(
            name='BrewSync Admin',
            email=email,
            role=UserRole.ADMIN,
            is_active=True,
            is_verified=True,
        )
        admin.set_password(password)
        db.session.add(admin)
        db.session.flush()
        db.session.add(Employee(user_id=admin.id, employee_code='ADM-0001'))
    else:
        admin.role = UserRole.ADMIN
        admin.is_active = True
        admin.is_verified = True
        if not admin.check_password(password):
            admin.set_password(password)
        if not admin.employee:
            db.session.add(Employee(user_id=admin.id, employee_code='ADM-0001'))

    db.session.commit()
    return admin
