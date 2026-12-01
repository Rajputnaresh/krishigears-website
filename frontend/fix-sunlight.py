import re

with open('src/app/globals.css', 'r') as f:
    css = f.read()

# Make all light mode text pure black for max contrast
css = re.sub(r'html\.sunlight \.text-zinc-300,\s*html\.sunlight \.text-zinc-400 \{\s*color: #[0-9A-Fa-f]+ !important;\s*\}', 
             'html.sunlight .text-zinc-300,\nhtml.sunlight .text-zinc-400 {\n    color: #000000 !important;\n    font-weight: 600 !important;\n}', css)

css = re.sub(r'html\.sunlight \.text-zinc-500,\s*html\.sunlight \.text-zinc-600 \{\s*color: #[0-9A-Fa-f]+ !important;\s*\}', 
             'html.sunlight .text-zinc-500,\nhtml.sunlight .text-zinc-600 {\n    color: #000000 !important;\n    font-weight: 500 !important;\n}', css)

# Make borders highly visible (from light gray to stark dark gray)
css = re.sub(r'border-color: #D4D4D8 !important;', 'border-color: #000000 !important;', css)

# Make lime text pure deep green for legibility
css = re.sub(r'html\.sunlight \.text-lime-300,.*?color: #15803D !important;\s*\}', 
             'html.sunlight .text-lime-300,\nhtml.sunlight .text-lime-400,\nhtml.sunlight .text-lime-500,\nhtml.sunlight .text-lime-600 {\n    color: #022C22 !important;\n    font-weight: 900 !important;\n}', css, flags=re.DOTALL)

with open('src/app/globals.css', 'w') as f:
    f.write(css)

print("Globals updated!")
