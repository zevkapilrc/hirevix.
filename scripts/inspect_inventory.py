import os
import sys
import json

def inspect_all():
    sys.path.insert(0, os.path.abspath('backend'))
    
    # 1. FastAPI Endpoints via OpenAPI
    fastapi_endpoints = []
    try:
        from app.main import app
        openapi = app.openapi()
        paths = openapi.get('paths', {})
        for path, methods in paths.items():
            for method, spec in methods.items():
                if method.lower() in ['get', 'post', 'put', 'patch', 'delete', 'options', 'head']:
                    fastapi_endpoints.append({
                        "path": path,
                        "method": method.upper(),
                        "summary": spec.get("summary", ""),
                        "description": spec.get("description", ""),
                        "operation_id": spec.get("operationId", ""),
                        "tags": spec.get("tags", []),
                        "parameters": [p.get("name") for p in spec.get("parameters", [])],
                        "has_request_body": "requestBody" in spec,
                        "responses": list(spec.get("responses", {}).keys())
                    })
    except Exception as e:
        print("Error inspecting FastAPI:", e)

    # 2. Next.js Pages & Layouts
    frontend_pages = []
    frontend_layouts = []
    nextjs_api_routes = []
    
    app_dir = os.path.abspath('frontend/app')
    for root, dirs, files in os.walk(app_dir):
        for f in files:
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, app_dir).replace('\\', '/')
            if f in ['page.tsx', 'page.jsx', 'page.js']:
                route_path = '/' + os.path.dirname(rel_path)
                if route_path == '/.':
                    route_path = '/'
                frontend_pages.append({
                    "route": route_path,
                    "file": f"frontend/app/{rel_path}",
                    "name": f
                })
            elif f in ['layout.tsx', 'layout.jsx', 'layout.js']:
                route_path = '/' + os.path.dirname(rel_path)
                if route_path == '/.':
                    route_path = '/'
                frontend_layouts.append({
                    "route": route_path,
                    "file": f"frontend/app/{rel_path}"
                })
            elif f in ['route.ts', 'route.js']:
                route_path = '/' + os.path.dirname(rel_path)
                nextjs_api_routes.append({
                    "route": route_path,
                    "file": f"frontend/app/{rel_path}"
                })

    # 3. Database Models
    models_info = []
    try:
        from app.database import Base
        import app.models # triggers model registration
        for table_name, table in Base.metadata.tables.items():
            cols = [{"name": c.name, "type": str(c.type), "nullable": c.nullable, "primary_key": c.primary_key} for c in table.columns]
            models_info.append({
                "table": table_name,
                "columns": cols
            })
    except Exception as e:
        print("Error inspecting DB models:", e)

    # 4. Environment Variables
    env_vars = []
    env_paths = ['.env', 'backend/.env', 'backend/.env.example', 'frontend/.env', 'frontend/.env.local', 'frontend/.env.example']
    found_env_keys = set()
    for ep in env_paths:
        if os.path.exists(ep):
            with open(ep, 'r', encoding='utf-8', errors='ignore') as ef:
                for line in ef:
                    line = line.strip()
                    if line and not line.startswith('#') and '=' in line:
                        k = line.split('=', 1)[0].strip()
                        found_env_keys.add(k)
    env_vars = sorted(list(found_env_keys))

    out = {
        "summary": {
            "total_fastapi_endpoints": len(fastapi_endpoints),
            "total_frontend_pages": len(frontend_pages),
            "total_frontend_layouts": len(frontend_layouts),
            "total_nextjs_api_routes": len(nextjs_api_routes),
            "total_db_tables": len(models_info),
            "total_env_vars_detected": len(env_vars)
        },
        "fastapi_endpoints": fastapi_endpoints,
        "frontend_pages": frontend_pages,
        "frontend_layouts": frontend_layouts,
        "nextjs_api_routes": nextjs_api_routes,
        "database_models": models_info,
        "environment_variables": env_vars
    }

    with open('inventory_dump.json', 'w', encoding='utf-8') as f:
        json.dump(out, f, indent=2)

    print("Inventory dumped successfully to inventory_dump.json")
    print(out["summary"])

if __name__ == '__main__':
    inspect_all()
