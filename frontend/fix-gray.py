with open('src/app/globals.css', 'r') as f:
    css = f.read()

# Add gray aliases to the zinc rules
css = css.replace('html.sunlight .text-zinc-300,', 'html.sunlight .text-zinc-300,\nhtml.sunlight .text-gray-300,\nhtml.sunlight .text-slate-300,')
css = css.replace('html.sunlight .text-zinc-400 {', 'html.sunlight .text-zinc-400,\nhtml.sunlight .text-gray-400,\nhtml.sunlight .text-slate-400 {')
css = css.replace('html.sunlight .text-zinc-500,', 'html.sunlight .text-zinc-500,\nhtml.sunlight .text-gray-500,\nhtml.sunlight .text-slate-500,')
css = css.replace('html.sunlight .text-zinc-600 {', 'html.sunlight .text-zinc-600,\nhtml.sunlight .text-gray-600,\nhtml.sunlight .text-slate-600 {')
css = css.replace('html.sunlight .border-zinc-800,', 'html.sunlight .border-zinc-800,\nhtml.sunlight .border-gray-800,\nhtml.sunlight .border-slate-800,')

with open('src/app/globals.css', 'w') as f:
    f.write(css)

print("Gray aliases added!")
