# VisionPlus - Eye Care Website

A modern, responsive e-commerce homepage for an eyewear brand, built with React and Tailwind CSS.

## Project Structure

- `index.html`: Entry point, Tailwind config, and layout styles.
- `login.html`: Pure HTML Login page.
- `register.html`: Pure HTML Registration page.
- `products.html`: Product listing and filtering page.
- `app.js`: Main application component for home page.
- `firebase-config.js`: Shared Firebase configuration (Pure ES Module).
- `auth.js`: Pure JS Authentication logic (Login, Register) - imports from `firebase-config.js`.
- `components/`:
  - `Navbar.js`: Responsive navigation bar.
  - `Hero.js`: Hero banner.
  - `Categories.js`: Category grid.
  - `ProductGrid.js`: Featured products.
  - `ProductList.js`: Full product list with filters.
  - `Footer.js`: Site footer.

## Design System

- **Primary Color**: Teal (#00bac6)
- **Secondary Color**: Dark Gray (#2d2d2d)
- **Accent Color**: Orange (#f7a400)
- **Font**: Sans-serif (System default / Inter-like)

## Assets

Images are sourced from Unsplash and stored in `trickle/assets`.

## Maintenance

- Update this README when adding new pages or significant features.
- Follow the style guide in `index.html` for consistency.