# DevOps Engineer Portfolio Website

A modern, responsive React.js portfolio website template designed specifically for DevOps Engineers. Features dynamic content, smooth animations, and a professional dark theme.

## 🚀 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dynamic Content**: Easy to customize through a single data file
- **Modern UI/UX**: Glass-morphism design with smooth animations
- **Professional Sections**: Hero, About, Skills, Experience, Projects, Certifications, Contact
- **Interactive Elements**: Animated skill bars, hover effects, and smooth scrolling
- **SEO Optimized**: Proper meta tags and semantic HTML structure

## 📋 Prerequisites

Before you begin, ensure you have the following installed on your system:

### Required Software

1. **Node.js** (version 14.0 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **npm** (comes with Node.js) or **yarn**
   - Verify npm: `npm --version`
   - Or install yarn: `npm install -g yarn`

3. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

### System Requirements

- **Operating System**: Windows 10/11, macOS 10.14+, or Linux
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: At least 500MB free space
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation Instructions

### Step 1: Navigate to Project Directory
```bash
cd c:\Users\Soham\CascadeProjects\SohamParikWeb
```

### Step 2: Install Dependencies
```bash
npm install
```

Or if you prefer yarn:
```bash
yarn install
```

### Step 3: Start Development Server
```bash
npm start
```

Or with yarn:
```bash
yarn start
```

The application will automatically open in your browser at `http://localhost:3000`

## 📁 Project Structure

```
SohamParikWeb/
├── public/
│   └── index.html          # Main HTML file
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.js      # Navigation component
│   │   ├── Hero.js        # Hero section
│   │   ├── About.js       # About section
│   │   ├── Skills.js      # Skills section
│   │   ├── Experience.js  # Experience timeline
│   │   ├── Projects.js    # Projects showcase
│   │   ├── Certifications.js # Certifications display
│   │   ├── Contact.js     # Contact form
│   │   └── Footer.js      # Footer component
│   ├── data/
│   │   └── portfolioData.js # Dynamic content data
│   ├── App.js             # Main App component
│   ├── App.css            # Global styles
│   ├── index.js           # Entry point
│   └── index.css          # Base styles
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🎨 Customization

### 1. Personal Information
Edit `src/data/portfolioData.js` to customize:
- Personal details (name, email, phone, etc.)
- About section content
- Skills and proficiency levels
- Work experience
- Projects portfolio
- Certifications

### 2. Styling
- Modify `src/App.css` for global styles
- Edit individual component CSS files for specific styling
- Color scheme can be changed by updating CSS custom properties

### 3. Adding New Sections
1. Create a new component in `src/components/`
2. Import and add it to `src/App.js`
3. Update the navigation in `src/components/Navbar.js`

## 📦 Dependencies

### Core Dependencies
- **react**: ^18.2.0 - Core React library
- **react-dom**: ^18.2.0 - React DOM rendering
- **react-router-dom**: ^6.3.0 - Client-side routing
- **react-icons**: ^4.4.0 - Icon library
- **framer-motion**: ^7.2.1 - Animation library

### Development Dependencies
- **react-scripts**: 5.0.1 - Build tools and configuration

## 🚀 Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (irreversible)

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deployment Options
- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use `gh-pages` package
- **Firebase Hosting**: Use Firebase CLI

## 🔧 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   ```bash
   # Kill process on port 3000 (Windows)
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Or use a different port
   set PORT=3001 && npm start
   ```

2. **Node modules issues**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build errors**
   ```bash
   # Clear cache
   npm start -- --reset-cache
   ```

## 📱 Browser Compatibility

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Search existing issues on GitHub
3. Create a new issue with detailed information

---

**Happy coding! 🚀**
