# EcoMart - Amazon-Style Marketplace Demo

A React-based e-commerce marketplace demo built with Vite, featuring a complete shopping experience from product browsing to checkout.

## Features

- **Product Catalog**: Browse products by department with search and sorting
- **Shopping Cart**: Add/remove items with quantity management
- **Checkout Flow**: Multi-step checkout with address, payment, and verification forms
- **Order Confirmation**: Safe order confirmation with order summary
- **Responsive Design**: Mobile-friendly layout
- **Client-Side Routing**: Custom routing for SPA experience

## Tech Stack

- **Frontend**: React 19
- **Build Tool**: Vite
- **Styling**: CSS Modules
- **Deployment**: GitHub Pages

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/websitedemoh/eco.git
   cd eco
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment

The app is deployed on GitHub Pages at: [https://websitedemoh.github.io/eco](https://websitedemoh.github.io/eco)

To deploy updates:

```bash
npm run build
npm run deploy
```

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── assets/             # Static assets
├── data.js             # Mock data and constants
├── App.jsx             # Main app component
└── main.jsx            # App entry point
```

## License

This project is for demonstration purposes.
