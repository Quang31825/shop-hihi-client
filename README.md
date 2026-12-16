# Shop Hihi client

The React + TypeScript storefront reads products, categories, and orders from
the Express API. The client uses `VITE_API_URL` as its API base URL.

## Run locally

1. Copy `.env.example` to `.env` and set `VITE_API_URL`, normally
   `http://localhost:4000/api`.
2. Start the server in `shop-hihi-server` with `npm run dev`. Configure its
   `CLIENT_URL` as `http://localhost:5173` and its Supabase credentials in the
   server's `.env`.
3. In a separate terminal, run:

   ```powershell
   npm install
   npm run dev
   ```

The client is served at `http://localhost:5173`. Never put the Supabase secret
key in the client environment.
