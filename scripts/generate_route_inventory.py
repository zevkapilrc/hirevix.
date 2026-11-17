import json

def run():
    with open('inventory_dump.json', 'r', encoding='utf-8') as f:
        data = json.load(f)

    pages = data['frontend_pages']
    layouts = data['frontend_layouts']

    def get_category(route):
        if '/admin' in route:
            return 'Admin Portal'
        elif '/enterprise' in route:
            return 'Enterprise Suite'
        elif '/(auth)' in route or any(k in route for k in ['/login', '/register', '/forgot', '/reset', '/verify', '/signin', '/signup', '/onboarding', '/career-onboarding']):
            return 'Authentication & Onboarding'
        elif any(k in route for k in ['/resume', '/ats-lab', '/document-studio']):
            return 'Resume Studio & ATS Lab'
        elif any(k in route for k in ['/career', '/skill-gap', '/skill-dna']):
            return 'Career Intelligence & Growth'
        elif any(k in route for k in ['/jobs', '/job-', '/saved-jobs', '/application-tracker']):
            return 'Jobs & Opportunity Discovery'
        elif '/interview' in route:
            return 'Interview Preparation & Arena'
        elif '/learning' in route:
            return 'Learning & Skill Development'
        elif '/tools' in route:
            return 'Specialized Career Tools'
        elif '/(marketing)' in route or route in ['/', '/about', '/contact', '/pricing', '/privacy', '/terms', '/faq', '/refund', '/resources', '/organizations', '/organizations/enterprises', '/organizations/universities']:
            return 'Public Website & Marketing'
        else:
            return 'Core Workspace & Platform Services'

    groups = {}
    for p in pages:
        cat = get_category(p['route'])
        groups.setdefault(cat, []).append(p)

    md = []
    md.append('# HIREVIX — COMPLETE ROUTE & PAGE INVENTORY\n\n')
    md.append('**Audited Environment:** Next.js 14.1.0 App Router\n\n')
    md.append(f'**Total Pages Audited:** {len(pages)}\n\n')
    md.append(f'**Total Layout Boundaries Audited:** {len(layouts)}\n\n')
    md.append('**Audit Date:** November 6, 2026\n\n---\n\n')

    md.append('## 1. Route Layouts Hierarchy\n\n')
    md.append('| Layout Route | Source File | Purpose & Scope |\n')
    md.append('|---|---|---|\n')
    for l in layouts:
        md.append(f"| `{l['route']}` | `{l['file']}` | Root / Subtree UI boundary |\n")

    md.append('\n---\n\n## 2. Page Inventory by Functional Domain\n\n')

    for cat in sorted(groups.keys()):
        items = groups[cat]
        md.append(f'### {cat} ({len(items)} Pages)\n\n')
        md.append('| Index | Normalized Route | Component File Path | Route Group / Segment |\n')
        md.append('|---|---|---|---|\n')
        for idx, p in enumerate(sorted(items, key=lambda x: x['route']), start=1):
            route = p['route']
            file_path = p['file']
            segment = route.split('/')[1] if len(route.split('/')) > 1 else 'root'
            md.append(f"| {idx:02d} | `{route}` | `{file_path}` | `{segment}` |\n")
        md.append('\n')

    with open('docs/HIREVIX_COMPLETE_ROUTE_INVENTORY.md', 'w', encoding='utf-8') as out:
        out.write(''.join(md))

    print(f'Successfully generated docs/HIREVIX_COMPLETE_ROUTE_INVENTORY.md with {len(pages)} pages across {len(groups)} domains.')

if __name__ == '__main__':
    run()

