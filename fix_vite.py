import re
with open("vite.config.ts", "r") as f:
    config = f.read()

config = re.sub(r'plugins:\s*\[sourceMapperPlugin\],', '', config)
config = re.sub(r'\.\.\.\(mode === "development"[\s\S]*?: \[\]\),', '', config)
with open("vite.config.ts", "w") as f:
    f.write(config)
