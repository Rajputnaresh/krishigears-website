import re

with open('src/app/globals.css', 'r') as f:
    css = f.read()

# Force tailwind black gradients to white gradients in sunlight mode
gradients_css = """
/* Fix gradients turning black over sunlight white backgrounds */
html.sunlight .from-black {
    --tw-gradient-from: #FFFFFF var(--tw-gradient-from-position) !important;
    --tw-gradient-to: rgba(255, 255, 255, 0) var(--tw-gradient-to-position) !important;
    --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to) !important;
}

html.sunlight .via-black\\/80,
html.sunlight .via-black\\/90,
html.sunlight .via-black\\/40,
html.sunlight .via-black {
    --tw-gradient-via-stops: var(--tw-gradient-from), rgba(255, 255, 255, 0.9) var(--tw-gradient-via-position), var(--tw-gradient-to) !important;
    --tw-gradient-stops: var(--tw-gradient-via-stops) !important;
}

html.sunlight .to-transparent {
    --tw-gradient-to: rgba(255, 255, 255, 0) var(--tw-gradient-to-position) !important;
}
"""

css += gradients_css

with open('src/app/globals.css', 'w') as f:
    f.write(css)

print("Gradients fixed!")
