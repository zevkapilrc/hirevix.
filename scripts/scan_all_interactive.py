import os
import re
import json

def scan_all_interactive_elements():
    directories = [
        os.path.join('frontend', 'app'),
        os.path.join('frontend', 'src', 'components'),
        os.path.join('frontend', 'components')
    ]
    
    elements = []
    issues = []
    issue_counter = 1
    
    button_regex = re.compile(r'<(?:button|Button|IconButton)\b([^>]*)>(.*?)</(?:button|Button|IconButton)>', re.DOTALL)
    self_closing_btn = re.compile(r'<(?:Button|IconButton)\b([^/>]*)\s*/>')
    link_regex = re.compile(r'<(?:Link|a)\b([^>]*?)href=(?:\{["\']?([^"\'}]+)["\']?\}|["\']([^"\']+)["\'])', re.DOTALL)
    form_regex = re.compile(r'<form\b([^>]*)>', re.DOTALL)
    input_regex = re.compile(r'<(?:input|Input|Textarea|textarea|Select|select)\b([^>]*)>', re.DOTALL)
    
    file_count = 0
    
    for base_dir in directories:
        if not os.path.exists(base_dir):
            continue
        for root, dirs, files in os.walk(base_dir):
            if 'node_modules' in root or '.next' in root:
                continue
            for f in files:
                if f.endswith('.tsx') or f.endswith('.jsx'):
                    file_count += 1
                    fpath = os.path.join(root, f)
                    with open(fpath, 'r', encoding='utf-8', errors='ignore') as fp:
                        content = fp.read()
                        
                    rel_path = os.path.relpath(fpath, 'frontend').replace('\\', '/')
                    
                    # 1. Standard Buttons
                    for bm in button_regex.finditer(content):
                        attrs = bm.group(1)
                        inner = re.sub(r'<[^>]+>', '', bm.group(2)).strip()
                        inner = inner[:50] if inner else 'Icon / Dynamic'
                        
                        has_onclick = 'onClick' in attrs
                        is_noop = bool(re.search(r'onClick\s*=\s*\{\s*\(\s*\)\s*=>\s*\{\s*\}\s*\}', attrs))
                        is_console = bool(re.search(r'onClick\s*=\s*\{\s*\(\s*\)\s*=>\s*console\.log', attrs))
                        is_disabled = 'disabled' in attrs
                        is_submit = 'type="submit"' in attrs or "type='submit'" in attrs
                        
                        status = 'REAL'
                        if not has_onclick and not is_submit:
                            status = 'MISSING_HANDLER'
                        elif is_noop or is_console:
                            status = 'NO_OP_HANDLER'
                        elif is_disabled:
                            status = 'DISABLED'
                            
                        elements.append({
                            'file': rel_path,
                            'type': 'button',
                            'label': inner,
                            'status': status,
                            'has_onclick': has_onclick
                        })
                        
                        if status in ['NO_OP_HANDLER', 'MISSING_HANDLER']:
                            issues.append({
                                'id': f'DISC-BTN-{issue_counter:04d}',
                                'file': rel_path,
                                'severity': 'High' if status == 'NO_OP_HANDLER' else 'Medium',
                                'type': 'Incomplete Button Handler',
                                'description': f'Button "{inner}" has status {status}'
                            })
                            issue_counter += 1

                    # 2. Self-closing Buttons
                    for sbm in self_closing_btn.finditer(content):
                        attrs = sbm.group(1)
                        has_onclick = 'onClick' in attrs
                        is_noop = bool(re.search(r'onClick\s*=\s*\{\s*\(\s*\)\s*=>\s*\{\s*\}\s*\}', attrs))
                        elements.append({
                            'file': rel_path,
                            'type': 'self_closing_button',
                            'label': 'Icon / Primitive',
                            'status': 'NO_OP_HANDLER' if is_noop else ('REAL' if has_onclick else 'MISSING_HANDLER'),
                            'has_onclick': has_onclick
                        })

                    # 3. Links
                    for lm in link_regex.finditer(content):
                        href = lm.group(2) or lm.group(3) or ''
                        is_dead = href in ['#', '', 'javascript:void(0)']
                        elements.append({
                            'file': rel_path,
                            'type': 'link',
                            'destination': href,
                            'status': 'DEAD_LINK' if is_dead else 'VALID_LINK'
                        })
                        if is_dead:
                            issues.append({
                                'id': f'DISC-LNK-{issue_counter:04d}',
                                'file': rel_path,
                                'severity': 'Medium',
                                'type': 'Dead Link Target',
                                'description': f'Link in {rel_path} has dead href "{href}"'
                            })
                            issue_counter += 1

                    # 4. Forms
                    for fm in form_regex.finditer(content):
                        attrs = fm.group(1)
                        has_submit = 'onSubmit' in attrs
                        elements.append({
                            'file': rel_path,
                            'type': 'form',
                            'status': 'BOUND' if has_submit else 'UNBOUND'
                        })
                        if not has_submit:
                            issues.append({
                                'id': f'DISC-FRM-{issue_counter:04d}',
                                'file': rel_path,
                                'severity': 'High',
                                'type': 'Unbound Form',
                                'description': f'Form in {rel_path} has no onSubmit handler'
                            })
                            issue_counter += 1
                            
                    # 5. Inputs
                    for im in input_regex.finditer(content):
                        attrs = im.group(1)
                        has_change = 'onChange' in attrs
                        elements.append({
                            'file': rel_path,
                            'type': 'input_field',
                            'status': 'CONTROLLED' if has_change else 'STATIC_OR_UNCONTROLLED'
                        })

    return elements, issues, file_count

elements, issues, total_files = scan_all_interactive_elements()
print(f"Scanned {total_files} component files.")
print(f"Total Interactive Elements Discovered: {len(elements)}")
print(f"  Buttons/Controls: {len([e for e in elements if 'button' in e['type']])}")
print(f"  Links: {len([e for e in elements if e['type'] == 'link'])}")
print(f"  Forms: {len([e for e in elements if e['type'] == 'form'])}")
print(f"  Input Controls: {len([e for e in elements if e['type'] == 'input_field'])}")
print(f"Total Potential Functional Issues Discovered: {len(issues)}")

# Save updated interactive elements data
with open('scratch/interactive_elements_audit.json', 'w', encoding='utf-8') as f:
    json.dump({
        'total_files': total_files,
        'total_elements': len(elements),
        'elements_sample': elements[:150],
        'issues': issues
    }, f, indent=2)
print("Saved scratch/interactive_elements_audit.json successfully")
