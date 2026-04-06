with open("src/styles/globals.css", "r") as f:
    text = f.read()
import_str = "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Inter:wght@300;400;500;600;700&display=swap');\n"
if import_str not in text:
    text = import_str + text
with open("src/styles/globals.css", "w") as f:
    f.write(text)
