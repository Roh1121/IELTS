# IELTS Academy - Modern Institute Homepage

A modern and professional IELTS Institute homepage built with React, Tailwind CSS, and React Icons.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with blue accent color (#2563EB)
- **Interactive Components**: Hover effects, animations, and smooth transitions
- **Mobile Navigation**: Collapsible hamburger menu for mobile devices
- **Professional Typography**: Uses Inter and Poppins fonts

## Sections

1. **Navbar**: Logo and navigation menu with mobile hamburger menu
2. **Hero Section**: Eye-catching headline with call-to-action button
3. **Features**: 4 feature cards highlighting key services
4. **Testimonials**: Student success stories with ratings
5. **Footer**: Contact information and social media links

## Tech Stack

- **React** (v18.2.0) - Frontend framework
- **Tailwind CSS** (v3.3.5) - Utility-first CSS framework
- **React Icons** (v4.12.0) - Icon library
- **PostCSS & Autoprefixer** - CSS processing

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd ielts-institute
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── Navbar.js      # Navigation component
│   ├── Hero.js        # Hero section
│   ├── Features.js    # Feature cards section
│   ├── Testimonials.js # Student testimonials
│   └── Footer.js      # Footer with contact info
├── App.js             # Main app component
├── index.js           # React entry point
└── index.css          # Global styles with Tailwind
```

## Customization

### Colors
The primary blue color can be customized in `tailwind.config.js`:
```javascript
colors: {
  'primary-blue': '#2563EB', // Change this value
}
```

### Fonts
Fonts are imported in `src/index.css` and can be modified there.

## Deployment

To deploy this application:

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your hosting service (Netlify, Vercel, etc.)

## Contact

For any questions or support, please contact:
- Email: info@ieltsacademy.com
- Phone: +125-456-7880

---

Built with ❤️ for IELTS Academy
