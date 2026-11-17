import json

def run():
    with open('inventory_dump.json', 'r', encoding='utf-8') as f:
        data = json.load(f)

    next_apis = data['nextjs_api_routes']
    fastapi_endpoints = data['fastapi_endpoints']

    md = []
    md.append('# HIREVIX — COMPLETE API & ENDPOINT INVENTORY\n\n')
    md.append(f'**Total Next.js Edge / Node API Routes:** {len(next_apis)}\n\n')
    md.append(f'**Total FastAPI Enterprise Endpoints:** {len(fastapi_endpoints)}\n\n')
    md.append('**Audit Date:** November 6, 2026\n\n---\n\n')

    md.append('## 1. Next.js API Routes (BFF / Edge Proxies)\n\n')
    md.append('| Index | HTTP Endpoint | File Path | Scope & Functionality |\n')
    md.append('|---|---|---|---|\n')
    for idx, api in enumerate(sorted(next_apis, key=lambda x: x['route']), start=1):
        r = api['route']
        f = api['file']
        scope = "Edge / Service Function"
        if "admin" in r:
            scope = "Admin Webhook / Management"
        elif "ai" in r:
            scope = "AI Generation / LLM Proxy"
        elif "cashfree" in r:
            scope = "Payment Gateway Order Creation"
        elif "interview" in r:
            scope = "Interview Audio / TTS Proxy"
        elif "notifications" in r:
            scope = "WebPush & VAPID Delivery"
        elif "resume" in r:
            scope = "Document Extraction & Analysis"
        md.append(f"| {idx:02d} | `{r}` | `{f}` | {scope} |\n")

    md.append('\n---\n\n## 2. FastAPI Enterprise Endpoints by Tag / Service Domain\n\n')

    # Group FastAPI endpoints by tag
    tagged_endpoints = {}
    for ep in fastapi_endpoints:
        tags = ep.get('tags', [])
        primary_tag = tags[0] if tags else 'general'
        tagged_endpoints.setdefault(primary_tag, []).append(ep)

    for tag in sorted(tagged_endpoints.keys()):
        endpoints = tagged_endpoints[tag]
        md.append(f'### Tag: `{tag}` ({len(endpoints)} Endpoints)\n\n')
        md.append('| Method | Path | Summary / Operation | Parameters / Request Body | Status Responses |\n')
        md.append('|---|---|---|---|---|\n')
        for ep in sorted(endpoints, key=lambda x: (x['path'], x['method'])):
            method = ep['method']
            path = ep['path']
            summary = ep.get('summary') or ep.get('operation_id') or '-'
            params = ', '.join(ep.get('parameters', []))
            if ep.get('has_request_body'):
                params = (params + ' + [RequestBody]' if params else '[RequestBody]')
            if not params:
                params = '-'
            responses = ', '.join(ep.get('responses', [])) or '200'
            md.append(f"| `{method}` | `{path}` | {summary} | `{params}` | `{responses}` |\n")
        md.append('\n')

    with open('docs/HIREVIX_COMPLETE_API_INVENTORY.md', 'w', encoding='utf-8') as out:
        out.write(''.join(md))

    print(f'Successfully generated docs/HIREVIX_COMPLETE_API_INVENTORY.md with {len(next_apis)} Next.js routes and {len(fastapi_endpoints)} FastAPI endpoints.')

if __name__ == '__main__':
    run()

