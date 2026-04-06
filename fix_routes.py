with open("src/routes.tsx", "r") as f:
    text = f.read()

text = text.replace("const isDevelopment = import.meta.env.MODE === 'development';", "")
text = text.replace("const NotFoundPage = isDevelopment ? lazy(() => import('../dev-tools/src/PageNotFound')) : lazy(() => import('./pages/_404'));", "const NotFoundPage = lazy(() => import('./pages/_404'));")

with open("src/routes.tsx", "w") as f:
    f.write(text)
