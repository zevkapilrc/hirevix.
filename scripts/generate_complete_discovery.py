import os
import re
import json

def scan_routes():
    routes = []
    base_dir = os.path.join('frontend', 'app')
    for root, dirs, files in os.walk(base_dir):
        if 'page.tsx' in files or 'page.jsx' in files:
            page_file = 'page.tsx' if 'page.tsx' in files else 'page.jsx'
            full_path = os.path.join(root, page_file)
            rel_path = os.path.relpath(root, base_dir)
            
            # compute route pattern
            parts = rel_path.split(os.sep)
            cleaned_parts = [p for p in parts if not (p.startswith('(') and p.endswith(')'))]
            if not cleaned_parts or cleaned_parts == ['.']:
                url_path = '/'
            else:
                url_path = '/' + '/'.join(cleaned_parts)
                
            # determine route group
            group = 'root'
            for p in parts:
                if p.startswith('(') and p.endswith(')'):
                    group = p[1:-1]
                    break
            
            is_dynamic = '[' in url_path
            
            # Domain classification
            domain = 'Domain H: Tools'
            p_lower = url_path.lower()
            if url_path in ['/', '/about', '/pricing', '/resources', '/faq', '/privacy', '/terms'] or url_path.startswith('/features') or group == 'marketing':
                domain = 'Domain A: Marketing & Landing'
            elif '/login' in p_lower or '/signup' in p_lower or '/auth' in p_lower or group == 'auth':
                domain = 'Domain A: Auth / Public'
            elif '/resume' in p_lower or '/ai-coach' in p_lower:
                domain = 'Domain B: Resume'
            elif '/template' in p_lower or '/cover-letter' in p_lower:
                domain = 'Domain C: Templates'
            elif '/career' in p_lower or '/skill-dna' in p_lower or '/skill-gap' in p_lower or '/salary-predictor' in p_lower or '/analytics' in p_lower or '/dashboard' in p_lower:
                domain = 'Domain D: Career Intelligence'
            elif '/interview' in p_lower:
                domain = 'Domain E: Interview'
            elif '/job' in p_lower or '/application' in p_lower:
                domain = 'Domain F: Jobs'
            elif '/learn' in p_lower or '/course' in p_lower:
                domain = 'Domain G: Learning'
            elif '/profile' in p_lower or '/settings' in p_lower or '/billing' in p_lower or '/subscription' in p_lower:
                domain = 'Domain I: Account & Settings'
            elif '/admin' in p_lower or '/enterprise' in p_lower:
                domain = 'Domain J: Admin & Enterprise'
                
            routes.append({
                'path': full_path.replace('\\', '/'),
                'url': url_path,
                'group': group,
                'dynamic': is_dynamic,
                'domain': domain
            })
    return sorted(routes, key=lambda x: x['url'])

def scan_interactive_elements(routes):
    key_urls = [
        '/',
        '/dashboard',
        '/resume/analyze',
        '/resume/builder',
        '/jobs',
        '/interview',
        '/pricing',
        '/login',
        '/settings',
        '/profile'
    ]
    
    elements = []
    issues = []
    issue_counter = 1
    
    for r in routes:
        if r['url'] in key_urls or any(k in r['url'] for k in ['/resume/analyze', '/pricing', '/dashboard']):
            fpath = r['path']
            if not os.path.exists(fpath):
                continue
            with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
                
            # find buttons
            button_matches = re.finditer(r'<button([^>]*)>(.*?)</button>', content, re.DOTALL)
            for bm in button_matches:
                attrs = bm.group(1)
                inner = re.sub(r'<[^>]+>', '', bm.group(2)).strip()
                inner = inner[:40] if inner else 'Icon / Unnamed Button'
                
                has_onclick = 'onClick' in attrs
                is_noop = bool(re.search(r'onClick\s*=\s*\{\s*\(\s*\)\s*=>\s*\{\s*\}\s*\}', attrs))
                is_console = bool(re.search(r'onClick\s*=\s*\{\s*\(\s*\)\s*=>\s*console\.log', attrs))
                is_disabled = 'disabled' in attrs
                
                status = 'REAL'
                if not has_onclick and 'type="submit"' not in attrs:
                    status = 'MISSING_HANDLER'
                elif is_noop or is_console:
                    status = 'NO_OP_HANDLER'
                elif is_disabled:
                    status = 'DISABLED'
                    
                el_record = {
                    'route': r['url'],
                    'type': 'button',
                    'label': inner,
                    'status': status,
                    'has_onclick': has_onclick
                }
                elements.append(el_record)
                
                if status in ['MISSING_HANDLER', 'NO_OP_HANDLER']:
                    issues.append({
                        'id': f'DISC-BTN-{issue_counter:03d}',
                        'route': r['url'],
                        'severity': 'High' if status == 'NO_OP_HANDLER' else 'Medium',
                        'type': 'Broken / Incomplete Button',
                        'description': f'Button "{inner}" has status {status}'
                    })
                    issue_counter += 1

            # find links
            link_matches = re.finditer(r'<Link([^>]*)href=["\']([^"\']+)["\']', content)
            for lm in link_matches:
                href = lm.group(2)
                is_dead = href in ['#', '', 'javascript:void(0)']
                elements.append({
                    'route': r['url'],
                    'type': 'link',
                    'destination': href,
                    'status': 'DEAD_LINK' if is_dead else 'VALID_LINK'
                })
                if is_dead:
                    issues.append({
                        'id': f'DISC-LNK-{issue_counter:03d}',
                        'route': r['url'],
                        'severity': 'Medium',
                        'type': 'Dead Link Target',
                        'description': f'Link in {r["url"]} has dead destination "{href}"'
                    })
                    issue_counter += 1

            # find forms
            form_matches = re.finditer(r'<form([^>]*)>', content)
            for fm in form_matches:
                fattrs = fm.group(1)
                has_submit = 'onSubmit' in fattrs
                elements.append({
                    'route': r['url'],
                    'type': 'form',
                    'status': 'SUBMIT_BOUND' if has_submit else 'UNBOUND_FORM'
                })
                if not has_submit:
                    issues.append({
                        'id': f'DISC-FRM-{issue_counter:03d}',
                        'route': r['url'],
                        'severity': 'High',
                        'type': 'Unbound Form',
                        'description': f'Form in {r["url"]} lacks onSubmit handler'
                    })
                    issue_counter += 1
                    
    return elements, issues

def scan_backend_endpoints():
    endpoints = []
    base_dir = os.path.join('backend', 'app', 'routes')
    for fname in os.listdir(base_dir):
        if fname.endswith('.py') and not fname.startswith('__'):
            fpath = os.path.join(base_dir, fname)
            with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                content = f.read()
            matches = re.finditer(r'@router\.(get|post|put|delete|patch)\(["\']([^"\']+)["\']', content)
            for m in matches:
                method = m.group(1).upper()
                path = m.group(2)
                endpoints.append({
                    'file': fname,
                    'method': method,
                    'path': path
                })
    return endpoints

def scan_services():
    services = []
    s_dir = os.path.join('frontend', 'src', 'lib', 'services')
    if os.path.exists(s_dir):
        for fname in os.listdir(s_dir):
            if fname.endswith('.ts') or fname.endswith('.js'):
                fpath = os.path.join(s_dir, fname)
                with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                # find endpoints called
                urls = re.findall(r'[\'"`](/api/[^\'"`]+)[\'"`]', content)
                services.append({
                    'service': fname,
                    'calls': list(set(urls))
                })
    return services

routes = scan_routes()
elements, issues = scan_interactive_elements(routes)
backend_endpoints = scan_backend_endpoints()
services = scan_services()

print(f"Total Routes Discovered: {len(routes)}")
print(f"Backend Endpoints Discovered: {len(backend_endpoints)}")
print(f"Interactive Elements Scanned: {len(elements)}")
print(f"Identified Functional Issues: {len(issues)}")

# Summary by Domain
domain_counts = {}
for r in routes:
    domain_counts[r['domain']] = domain_counts.get(r['domain'], 0) + 1
for d, c in sorted(domain_counts.items()):
    print(f"  {d}: {c} routes")
    
# Save structured discovery data
with open('scratch/discovery_data.json', 'w', encoding='utf-8') as f:
    json.dump({
        'routes': routes,
        'elements': elements,
        'issues': issues,
        'backend_endpoints': backend_endpoints,
        'services': services,
        'domain_counts': domain_counts
    }, f, indent=2)
print("Saved scratch/discovery_data.json successfully")
