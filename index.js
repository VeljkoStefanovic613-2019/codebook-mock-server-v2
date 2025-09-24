import express from "express";
import jsonServer from "json-server";
import auth from "json-server-auth";

const server = express();
  

// CORS for browser requests (preflight + standard)
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'https://codebookv2.netlify.app/');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Credentials', 'true');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

const middlewares = jsonServer.defaults();
server.use(middlewares);

// ONE shared router instance
const router = jsonServer.router('./data/db.json');
server.db = router.db; // expose lowdb instance if needed

// Optional convenience mirror under /api (same router instance, stays in sync)
server.use('/api', router);

// Auth rules and middleware for protected base routes
const rules = auth.rewriter({
  products: 444,
  featured_products: 444,
  orders: 660,
  users: 600
});
server.use(rules);
server.use(auth);

// Protected router at root (same router instance as /api)
server.use(router);

server.listen(8000, () => {
  console.log('API running on http://localhost:8000');
});