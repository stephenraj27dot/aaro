# AARO Green Microgreens E-commerce

A modern e-commerce platform for selling fresh microgreens with a focus on health and sustainability.

## Features

- 🛒 Complete shopping cart functionality
- 💳 Secure UPI and Cash on Delivery payment options
- 📱 Responsive design for all devices
- 🌙 Dark mode support
- 🎯 Product recommendations and seasonal availability
- 📦 Order tracking and management
- 🎁 Gift wrapping options
- 🏆 Loyalty rewards program

## Deployment to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [Netlify](https://app.netlify.com/)
   - Click "New site from Git"
   - Connect your repository
   - Set the build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Deploy site

3. **Alternative manual deployment:**
   - Drag and drop the `dist` folder to Netlify's deploy area

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

For UPI payments to work, set the following environment variable:
- `VITE_BUSINESS_UPI_ID` - Your business UPI ID

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Shadcn/ui components
- Framer Motion for animations
- React Router for navigation
- Lucide React for icons