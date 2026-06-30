# 🍽️ Lumina Hearth — Restaurant Page

A modular, single-page restaurant website built with vanilla JavaScript, Tailwind CSS v4, and Webpack. This project is part of [The Odin Project](https://www.theodinproject.com/) curriculum, showcasing a clean, component-based architecture for a dynamic restaurant landing page.

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/Webpack-8DD6F9?style=for-the-badge&logo=webpack&logoColor=black" alt="Webpack">
  <img src="https://img.shields.io/badge/PostCSS-DD3A0A?style=for-the-badge&logo=postcss&logoColor=white" alt="PostCSS">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
</p>

---

## ✨ Features

- **📦 Modular Architecture** — Each page (Home, Menu, Contact) is a separate JavaScript module, making the codebase clean and maintainable.
- **🎨 Tailwind CSS v4** — Fully styled with the latest Tailwind CSS, including custom design tokens for colors, typography, spacing, and border radius.
- **⚡ Dynamic Routing** — SPA-like navigation with event delegation, supporting dynamic content loading without page refresh.
- **🔥 Interactive Navigation** — Active state indicators with smooth transitions (`text-primary`, `font-bold`, `border-b-4`) for a polished UX.
- **📱 Responsive Design** — Fully responsive layout that adapts seamlessly from mobile to desktop.
- **🛠️ Webpack Bundling** — Optimized build process with Webpack for fast loading and production-ready assets.

---

## 🏗️ Project Structure

```
Restaurant-Page-271602ee/
├── src/
│   ├── index.html          # Main HTML entry point
│   ├── index.js            # Application entry point & routing logic
│   ├── styles.css          # Global styles & Tailwind directives
│   └── modules/            # Page modules
│       ├── app.js          # Core navigation & rendering logic
│       ├── home.js         # Home page content
│       ├── menu.js         # Menu page content
│       └── contact.js      # Contact page content
├── package.json            # Dependencies & scripts
├── webpack.config.js       # Webpack configuration
├── postcss.config.js       # PostCSS with Tailwind plugin
└── .gitignore              # Ignored files
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Kazumi500/Restaurant-Page-271602ee.git
   cd Restaurant-Page-271602ee
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   This will launch the app at `http://localhost:8080` with hot reloading.

4. **Build for production**
   ```bash
   npm run build
   ```
   The bundled files will be output to the `dist/` directory.

---

## 🎨 Design System

The project uses a custom design token system integrated with Tailwind CSS v4:

| Token Category | Example Values |
|----------------|----------------|
| **Colors** | `primary: #6b0d09`, `surface: #fff8f6`, `secondary: #994700` |
| **Typography** | `font-display-lg: 'Libre Caslon Text'`, `font-body-lg: 'Work Sans'` |
| **Text Scales** | `display-lg: 48px/56px`, `headline-md: 32px/40px`, `body-lg: 18px/28px` |
| **Spacing** | `xs: 4px`, `sm: 12px`, `md: 24px`, `lg: 48px`, `xl: 80px` |
| **Border Radius** | `DEFAULT: 0.125rem`, `lg: 0.25rem`, `xl: 0.5rem`, `full: 0.75rem` |

---

## 🧩 How It Works

### Navigation & Routing

The app uses **event delegation** to handle navigation clicks:

```javascript
document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]');
    if (btn) {
        e.preventDefault();
        App.navigate(btn.dataset.page);
        setActiveNav(btn.dataset.page);
    }
});
```

This approach ensures that even dynamically loaded buttons (e.g., inside the Menu page) work seamlessly.

### Active State Management

The `setActiveNav()` function updates the navigation bar to highlight the current page:

```javascript
function setActiveNav(activePage) {
    document.querySelectorAll('#nav-buttons [data-page]').forEach(btn => {
        btn.classList.remove('text-primary', 'font-bold', 'border-b-4', 'border-primary');
        btn.classList.add('text-on-surface-variant');
        if (btn.dataset.page === activePage) {
            btn.classList.remove('text-on-surface-variant');
            btn.classList.add('text-primary', 'font-bold', 'border-b-4', 'border-primary');
        }
    });
}
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **JavaScript (ES6+)** | Core application logic & DOM manipulation |
| **Tailwind CSS v4** | Utility-first styling with custom design tokens |
| **Webpack** | Module bundling & asset optimization |
| **PostCSS** | CSS processing with Tailwind plugin |
| **Node.js** | Development environment & build tools |

---

## 📸 Screenshots

![web-screenshot](https://api.pikwy.com/web/6a43c3d400ad4e00503ab047.jpg)

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgements

- [The Odin Project](https://www.theodinproject.com/) — Project inspiration and curriculum
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Google Fonts](https://fonts.google.com/) — Libre Caslon Text & Work Sans typefaces

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/Kazumi500">Kazumi500</a>
</p>
