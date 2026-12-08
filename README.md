# Bazaar Fresh — Online Grocery Store

A responsive static online grocery storefront built with **HTML5**, **CSS3**, and **vanilla JavaScript (ES Modules)**, featuring prices in **PKR**, category filtering, live search, a slide-out cart drawer with bill calculation, and a checkout modal.

## Project Files

- `index.html` — Semantic storefront layout, cart drawer, and checkout modal
- `styles.css` — Responsive grid, typography, drawer/modal transitions, and accessible focus styles
- `script.js` — Product catalog in PKR, search/category/sort filtering, `localStorage` cart state, and order confirmation
- `src/assets/images/` — Local hero and product photography
- `Dockerfile` — Lightweight `nginx:alpine` static web server exposing port `80`
- `Jenkinsfile` — Declarative CI/CD pipeline for build, smoke test, and Docker deployment

## Run with Docker

```bash
docker build -t bazaar-fresh-grocery .
docker run -d --name bazaar-fresh -p 80:80 bazaar-fresh-grocery
```

Visit `http://localhost` in your browser.

## Jenkins CI/CD Pipeline

1. Push this repository to GitHub.
2. Create a **Pipeline** job in Jenkins pointing to your repository's `Jenkinsfile`.
3. Ensure the Jenkins agent has Docker installed and permissions to run `docker build` and `docker run`.
