import re
import os

files_to_check = [
    r'frontend/app/(app)/resume-ai/components/ProcessingPipelineScreen.tsx',
    r'frontend/app/(app)/resume-ai/components/ResumeAILandingHero.tsx',
    r'frontend/app/(app)/resume-ai/components/ResumeAIEditorialSections.tsx',
    r'frontend/app/(app)/resume-ai/components/ResumeIntelligenceReportHub.tsx',
    r'frontend/app/(app)/resume-ai/components/LiveOriginalVsHirevixWorkspace.tsx',
    r'frontend/app/(app)/resume-ai/page.tsx',
    r'frontend/src/components/ui/profile-1.tsx',
    r'frontend/src/components/layout/GlobalNavbar.tsx',
]

all_ok = True
for fpath in files_to_check:
    if not os.path.exists(fpath):
        print(f"Missing: {fpath}")
        all_ok = False
        continue
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check brace matching
    curly = content.count('{') - content.count('}')
    paren = content.count('(') - content.count(')')
    square = content.count('[') - content.count(']')
    
    if curly != 0 or paren != 0 or square != 0:
        print(f"ERROR in {fpath}: bracket mismatch curly={curly}, paren={paren}, square={square}")
        all_ok = False
    else:
        print(f"OK: {fpath} (balanced braces, size={len(content)} bytes)")

if all_ok:
    print("\nALL FILES VERIFIED SUCCESSFULLY!")
