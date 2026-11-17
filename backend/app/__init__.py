"""
Hirevix Backend Application Package.
"""

__version__ = "3.0.0"

def __getattr__(name):
    if name in ("app", "create_app"):
        from .main import app, create_app
        return app if name == "app" else create_app
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")

__all__ = ["app", "create_app", "__version__"]
