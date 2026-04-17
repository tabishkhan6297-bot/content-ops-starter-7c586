# Shopify Discount App

A simple Shopify embedded app for creating discount codes. Built with React, Vite, and Shopify Polaris.

## Features

- Create percentage-based discount codes
- Modern UI with Shopify Polaris design system
- Shopify App Bridge integration for embedded apps
- Responsive design

## Prerequisites

- Node.js 18+ 
- A Shopify store (for testing)
- Shopify Partner account (for deployment)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Building for Production

```bash
npm run build
```

## Deployment to Shopify

To deploy this as an embedded Shopify app:

1. Create a new app in your [Shopify Partner Dashboard](https://partners.shopify.com/)
2. Configure the app URL to point to your deployed app
3. Update the App Bridge initialization with your API key
4. Deploy using your preferred hosting platform (Vercel, Netlify, etc.)

## Project Structure

```
shopify-discount-app/
├── src/
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Entry point
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## Technologies Used

- **React** - UI library
- **Vite** - Build tool and dev server
- **Shopify Polaris** - Design system
- **Shopify App Bridge** - Embedded app integration

## License

ISC
