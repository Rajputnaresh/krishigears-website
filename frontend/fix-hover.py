with open('src/app/globals.css', 'r') as f:
    css = f.read()

hover_css = """
/* Fix hover states in sunlight mode */
html.sunlight .hover\\:text-white:hover,
html.sunlight .hover\\:text-zinc-200:hover {
    color: #000000 !important;
}
html.sunlight .hover\\:text-lime-400:hover,
html.sunlight .hover\\:text-lime-500:hover {
    color: #022C22 !important;
}
"""

css += hover_css
with open('src/app/globals.css', 'w') as f:
    f.write(css)

