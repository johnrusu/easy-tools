# Easy Tools - Portfolio Projects

A collection of practical web applications and tools by Rusu Ionut, showcasing modern frontend development with Vue.js and React.

## 🚀 Live Demo

Visit the portfolio: [https://johnrusu.github.io/easy-tools/](https://johnrusu.github.io/easy-tools/)

## 📋 Featured Projects

### 1. Recipe Finder

Discover and explore delicious recipes with an intuitive search interface.

- **Tech Stack**: Vue.js, TypeScript, Vuetify, Auth0
- **Features**: Search by ingredients, secure authentication, save favorites, dietary preferences, detailed cooking instructions
- **Live Demo**: [Recipe Finder](https://johnrusu.github.io/recipe-finder/)

### 2. Ziare Romanesti

Catalog and reader for Romanian and English news sources.

- **Tech Stack**: Vue.js, TypeScript, Vite, Pinia, TailwindCSS
- **Features**: Language filters, catalog search, recent papers, in-app iframe reader
- **Live Demo**: [Ziare Romanesti](https://johnrusu.github.io/ziare/)

### 3. WiFi QR Code Generator

Generate QR codes for WiFi networks instantly with support for WPA, WEP, and open networks.

- **Tech Stack**: Vue.js, TypeScript, Pinia, TailwindCSS
- **Features**: Real-time validation, print-ready downloads
- **Live Demo**: [WiFi QR Code Generator](https://johnrusu.github.io/vue-qr-code-network-generator/)

### 4. Currency Converter

Real-time currency conversion tool with live exchange rates and a clean, intuitive interface.

- **Tech Stack**: Vue.js, TypeScript, Buefy, TailwindCSS
- **Features**: Live exchange rates, quick calculations
- **Live Demo**: [Currency Converter](https://johnrusu.github.io/vue-currency-converter/)

### 5. Folio

Full-stack notes workspace with Markdown support, image galleries, file attachments, and cloud sync.

- **Tech Stack**: React, TypeScript, Redux Toolkit, Material-UI, TailwindCSS, Auth0, MongoDB
- **Features**: Markdown & HTML preview, image gallery, file attachments, drag-and-drop, highlighting, dark/light mode, cloud sync & local guest mode
- **Live Demo**: [Folio](https://johnrusu.github.io/folio/)

### 6. Email Sender Service

Standalone Express-only project for sending HTML emails with Nodemailer.

- **Tech Stack**: Express, Nodemailer, TailwindCSS, Gmail SMTP
- **Features**: `POST /email`, `GET /health`, smoke test page, HTML template loading, recipient limits, concurrency controls
- **Live Demo**: [Email Sender Service](https://mailroom.rusu-ionut.ro/)

## 🛠️ Technologies Used

- **Frontend Frameworks**: Vue.js 3, React
- **Languages**: TypeScript, JavaScript, HTML5, CSS3
- **State Management**: Pinia, Redux
- **UI Libraries**: TailwindCSS, Material-UI
- **Build Tools**: Vite, Webpack

## 🎨 Design Features

- Responsive design for all screen sizes
- Warm neutral backgrounds, teal accents, and custom SVG illustrations
- Project search by name, description, or technology, with category filters
- Keyboard navigation, visible focus states, and reduced-motion support
- Responsive project cards with direct app, demo, and source links

The site uses plain HTML, CSS, and JavaScript without a build step. Page styles
live in `resources/styles.css`. `resources/projects.js` reads the published
portfolio and filters the collection; the cards in `index.html` stay in place
when that read fails.

## 📦 Installation & Usage

1. Clone the repository:

```bash
git clone https://github.com/johnrusu/easy-tools.git
```

2. Navigate to the project directory:

```bash
cd easy-tools
```

3. Open `index.html` in your browser or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

4. Visit `http://localhost:8000` in your browser

## 🌐 Deployment

This portfolio is deployed using GitHub Pages. To deploy your own version:

1. Fork this repository
2. Go to repository Settings → Pages
3. Select the main branch as the source
4. Your site will be published at `https://yourusername.github.io/easy-tools/`

## 👤 Author

**Rusu Ionut**

- Fullstack Developer | Vue.js & React Specialist
- GitHub: [@johnrusu](https://github.com/johnrusu)
- LinkedIn: [Ionut Rusu](https://www.linkedin.com/in/ionut-rusu-1035b112)
- Website: [rusu-ionut.ro](https://rusu-ionut.ro)

## 📄 License

© 2024 Rusu Ionut. All rights reserved.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

_Built with ❤️ using modern web technologies_
