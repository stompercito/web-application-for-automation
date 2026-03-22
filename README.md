# web-application-for-automation

ShopTest is a small React + Vite e-commerce app designed for QA practice. It includes 3 versions of the same experience so you can exercise functional, UI, accessibility, performance, debugging, and bug triage workflows.

## Local development

```bash
npm install
npm run dev
```

## GitHub Pages deployment on every commit

This repository now includes a GitHub Actions workflow at `.github/workflows/deploy-pages.yml`.

### How it works

1. Every push to `main` triggers the workflow.
2. The workflow installs dependencies with `npm ci`.
3. It builds the Vite app with the correct GitHub Pages base path.
4. It publishes the generated `dist/` folder to GitHub Pages.
5. It also creates a `404.html` fallback so SPA routes like `/cart` and `/checkout` still work when refreshed on Pages.

### One-time GitHub setup

1. Push this repository to GitHub.
2. In GitHub, open `Settings > Pages`.
3. Under `Build and deployment`, choose `Source: GitHub Actions`.
4. Make sure your default deployment branch is `main`.

After that, each commit pushed to `main` will publish the site automatically.

Expected URL:

```text
https://stompercito.github.io/web-application-for-automation/
```

## Notes for the automation demo

This app is the intended demo target for the `test-automation-framework` repository.

Recommended base URL for that framework:

```text
https://stompercito.github.io/web-application-for-automation/
```

Core user flows available for automation:

- Browse the home page product catalog
- Search products
- Open a product detail page
- Add items to cart
- Complete checkout
- Validate version-specific defects across V1, V2, and V3
