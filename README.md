# 🎞️ GSAP: Animation Practice with Vite

A practice repo for learning GSAP (GreenSock Animation Platform). The current experiment, `animation1`, animates a box on scroll using the ScrollTrigger plugin, with the earlier tween exercises kept as commented notes in the code.

![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)

🌐 **Live demo:** https://harry0x.github.io/gsap/

## ✨ Experiments

| Folder | What it shows |
|---|---|
| `animation1/` | Scroll-scrubbed animation: a box moves 800px and rotates 360 degrees as you scroll (`ScrollTrigger` with `scrub` and debug markers) |
| `animation1/src/main.js` (commented notes) | `gsap.to`, `gsap.from`, `gsap.fromTo`, `gsap.set`, easing such as `power2.inOut` and `back.inOut`, repeat and yoyo, and callbacks like `onStart` |

## 🛠 Tech Stack

| Part | Used |
|---|---|
| Animation | GSAP 3 with ScrollTrigger |
| Tooling | Vite |
| Markup and style | HTML, CSS, JavaScript (ES modules) |

## 📁 Project Structure

```
gsap/
├── .github/workflows/deploy.yml   # GitHub Pages deploy
└── animation1/
    ├── index.html
    ├── package.json
    └── src/
        ├── main.js      # GSAP code
        └── style.css
```

## 🚀 Run Locally

```bash
cd animation1
npm install
npm run dev       # start dev server
npm run build
npm run preview
```

## 🌐 Deployment

Every push to `main` builds `animation1` and deploys it to **GitHub Pages** through `.github/workflows/deploy.yml` (built with `--base=/gsap/`).

## 👤 Developer

**Hari Krishan** ([@harry0x](https://github.com/harry0x)), Full-Stack Developer
