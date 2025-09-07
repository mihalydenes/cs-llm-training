# Product Management Frontend

A React TypeScript frontend application for managing products, built to match the Figma design specifications and communicate with a FastAPI backend.

## Features

### ✅ Complete CRUD Operations
- **Create**: Add new products with name, description, price, and stock
- **Read**: View product list and individual product details
- **Update**: Edit existing product information
- **Delete**: Remove products with confirmation dialog

### ✅ User Interface Components
- **Product Grid**: Responsive grid layout displaying product cards
- **Search Functionality**: Filter products by name and description
- **Modal Dialogs**:
  - Add Product Dialog
  - Edit Product Dialog
  - Product Details Dialog
  - Delete Confirmation Dialog

### ✅ Design Implementation
- **Figma Design Match**: Styled to match the provided Figma mockup
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Interactive Elements**: Buttons, forms, and modals with proper hover states

### ✅ Technical Features
- **TypeScript**: Full type safety with interfaces for Product data
- **Error Handling**: User-friendly error messages for API failures
- **Loading States**: Visual feedback during API operations
- **Form Validation**: Required field validation and input constraints

## Technology Stack

- **React 18** with TypeScript
- **Axios** for API communication
- **React Modal** for dialog components
- **CSS3** with custom styling (no UI library dependencies)

## API Integration

The frontend communicates with a FastAPI backend running on `http://localhost:8000` with the following endpoints:

- `GET /products/` - Fetch all products
- `POST /products/` - Create a new product
- `GET /products/{id}` - Get a specific product
- `PUT /products/{id}` - Update a product
- `DELETE /products/{id}` - Delete a product

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- FastAPI backend running on http://localhost:8000

### Installation

1. Navigate to the project directory:
   ```bash
   cd 05_design/product-management
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Backend Requirements

Make sure the FastAPI backend is running with CORS enabled for `http://localhost:3000`. The backend should be accessible at `http://localhost:8000`.

## Usage

### Adding a Product
1. Click the "Add Product" button
2. Fill in the product details (name, description, price, stock)
3. Click "Add Product" to save

### Viewing Product Details
1. Click the "View" button on any product card
2. A modal will display the complete product information

### Editing a Product
1. Click the "Edit" button on any product card
2. Modify the product details in the form
3. Click "Update Product" to save changes

### Deleting a Product
1. Click the red delete button on any product card
2. Confirm the deletion in the dialog

### Searching Products
1. Type in the search box to filter products by name or description
2. Results update in real-time as you type

## Styling

The application uses custom CSS to match the Figma design specifications with Inter font family and precise color matching.

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
