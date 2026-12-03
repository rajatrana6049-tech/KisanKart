# KisanKart

KisanKart is a student academic project: a simple farmer-focused catalogue for fertilizers and farming essentials. The frontend keeps the original KisanKart page design and adds a working Express backend for submitting order/enquiry requests.

## Team members
- Rajat — 2510305032
- Ritik Kumar — 2505301048

## Features
- Responsive product catalogue
- Shopping cart and estimated total
- Order/enquiry form
- Express REST API
- Server-side validation of customer details and cart items
- Order requests saved locally in `data/orders.json`
- API health-check endpoint

## Tech stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js and Express
- Storage: JSON file (local academic/demo use)

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in your browser.

## API endpoints

### `GET /api/health`
Returns the API status.

### `GET /api/products`
Returns the product catalogue.

### `POST /api/orders`
Accepts a JSON order request with `name`, `phone`, optional `village` and `message`, `items`, and `total`. The server validates the cart against its product list and calculates the total itself before saving the order.

Example request:

```json
{
  "name": "Aman",
  "phone": "9876543210",
  "village": "Example village",
  "message": "Please contact me",
  "items": [
    { "productId": 1, "quantity": 2 }
  ]
}
```

## Important note
This project uses a local JSON file for demonstration storage. It is suitable for running with Node.js locally, but it is not production-grade storage. On serverless hosting such as Vercel, local file writes are not persistent; use a hosted database for production deployment.

Product names and prices are illustrative for the academic demonstration.
