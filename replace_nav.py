import os, re

files = ['x:/biz499_2/main.html', 'x:/biz499_2/job.html', 'x:/biz499_2/location.html', 'x:/biz499_2/website-design.html']

for filepath in files:
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Replace the hardcoded nav block with placeholder
        new_content = re.sub(r'<div class="nav-wrapper">.*?</nav>\s*</div>', '<div id="navbar-placeholder"></div>', content, flags=re.DOTALL)
        
        if '<div id="navbar-placeholder"></div>' not in content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Updated nav block in {filepath}")
        else:
            print(f"Already placeholder in {filepath}")
