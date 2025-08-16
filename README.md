# Bacshicray Website

A modern, responsive e-commerce website built with React that showcases the Bacshicray brand with luxury streetwear and contemporary fashion.

## Features

- **Modern Design**: Clean, minimalist aesthetic with premium typography and dark theme
- **Responsive Layout**: Fully responsive design that works on all devices
- **Product Catalog**: Browse products with filtering and search functionality
- **Shopping Cart**: Full cart functionality with quantity controls and order summary
- **Product Details**: Detailed product pages with size/color selection
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Mobile Navigation**: Collapsible mobile menu with smooth transitions

## Tech Stack

- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Framer Motion** - Animation library for smooth transitions
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd bacshicray-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header with cart
│   ├── Footer.jsx      # Site footer with links
│   └── ProductCard.jsx # Product display component
├── context/            # React context providers
│   └── CartContext.jsx # Shopping cart state management
├── data/               # Static data and mock content
│   └── products.js     # Product catalog data
├── pages/              # Page components
│   ├── Home.jsx        # Landing page
│   ├── Shop.jsx        # Product catalog
│   ├── ProductDetail.jsx # Individual product page
│   └── Cart.jsx        # Shopping cart
├── App.jsx             # Main app component with routing
├── main.jsx            # React entry point
└── index.css           # Global styles and Tailwind imports
```

## Features Overview

### Home Page
- Hero section with brand messaging
- Featured products showcase
- Brand story section
- Newsletter signup

### Shop Page
- Product grid with filtering
- Search functionality
- Category filtering
- Grid/List view toggle
- Responsive product cards

### Product Detail Page
- Product image gallery
- Size and color selection
- Quantity controls
- Add to cart functionality
- Related products

### Shopping Cart
- Cart item management
- Quantity adjustments
- Order summary with tax/shipping
- Promo code input
- Checkout process

## Customization

### Colors
The color scheme is defined in `tailwind.config.js`:
- `fog-black`: Primary black (#000000)
- `fog-gray`: Secondary gray (#1a1a1a)
- `fog-light-gray`: Light gray (#333333)
- `fog-white`: White (#ffffff)
- `fog-gold`: Accent gold (#d4af37)

### Typography
- **Primary Font**: Inter (sans-serif)
- **Display Font**: Playfair Display (serif)

### Adding Products
Edit `src/data/products.js` to add or modify products:
```javascript
{
  id: 9,
  name: "New Product Name",
  price: 150,
  category: "hoodies",
  image: "product-image-url",
  description: "Product description",
  sizes: ["S", "M", "L", "XL"],
  colors: ["Black", "White"],
  inStock: true
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images and assets
- Lazy loading for better performance
- Efficient state management
- Minimal bundle size

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational purposes only. Bacshicray is a registered trademark.

## Acknowledgments

- Bacshicray for brand inspiration
- Unsplash for product images
- Lucide for beautiful icons
- Tailwind CSS for the styling framework 