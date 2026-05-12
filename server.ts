import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'voltcraft-industrial-secret-key-2024';

// Initialize Database
const db = new Database('voltcraft.db');

// Create tables if they don't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'admin'
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    category TEXT,
    description TEXT,
    specs TEXT,
    image_url TEXT,
    brochure_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    role TEXT,
    company TEXT,
    content TEXT,
    image_url TEXT
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`);

// Seed initial admin if not present
const adminExists = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@ace-electrical.com');
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO users (email, password) VALUES (?, ?)').run('admin@ace-electrical.com', hashedPassword);
}

// Seed initial products
const initialProducts = [
  { 
    name: '33KV Substations Lattice Structure', 
    category: 'Substation structure', 
    description: 'Hot-dip galvanized lattice structures for high-voltage power substations. Engineered for maximum structural integrity and environmental resistance.', 
    image_url: 'https://images.unsplash.com/photo-1544724569-5f546fa66075?q=80&w=800&auto=format&fit=crop',
    specs: JSON.stringify([
      { label: "Voltage Class", value: "Up to 400KV" },
      { label: "Material", value: "IS 2062 Grade Steel" },
      { label: "Coating", value: "Hot Dip Galvanized (80-100 Microns)" },
      { label: "Design Standards", value: "IS 800, IS 802" }
    ])
  },
  { 
    name: 'Earthing Electrode & Materials', 
    category: 'Earthing materials', 
    description: 'Maintenance-free copper-bonded chemical earthing electrodes and related accessories. Provides low resistance path to earth for lightning and fault current protection.', 
    image_url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop',
    specs: JSON.stringify([
      { label: "Rod Length", value: "3000mm" },
      { label: "Outer Diameter", value: "17.2mm - 25mm" },
      { label: "Coating Thickness", value: "250 Microns Copper" },
      { label: "Service Life", value: "25+ Years" }
    ])
  },
  { 
    name: 'Rural Electrification Equipment', 
    category: 'Rural electrification Works', 
    description: 'Comprehensive hardware and equipment for rural power distribution networks. Robust construction to handle fluctuating loads and harsh environments.', 
    image_url: 'https://images.unsplash.com/photo-1558485940-8eeedbf29d71?q=80&w=800&auto=format&fit=crop',
    specs: JSON.stringify([
      { label: "Capacity", value: "Standard Distribution" },
      { label: "Phase", value: "3 Phase, 50Hz" },
      { label: "Standard", value: "IS 2026 / RDSS Norms" }
    ])
  },
  { 
    name: 'Industrial Cable Support Systems', 
    category: 'Cable Tray perforated, ladder & Raceway', 
    description: 'Heavy-duty perforated, ladder, and raceway cable trays for organized industrial power cable distribution. Modular design for fast installation.', 
    image_url: 'https://images.unsplash.com/photo-1544724569-5f546fa66075?q=80&w=800&auto=format&fit=crop',
    specs: JSON.stringify([
      { label: "Width", value: "100mm to 1000mm" },
      { label: "Side Rail Height", value: "50mm to 150mm" },
      { label: "Finish", value: "Pre-Galvanized / Powder Coated" },
      { label: "Material Thickness", value: "1.6mm to 3.0mm" }
    ])
  },
  { 
    name: 'Industrial PEB Structural Frame', 
    category: 'PEB Structure', 
    description: 'High-tensile steel PEB structures for industrial warehouses and manufacturing facilities. Optimized design for large clear spans.', 
    image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
    specs: JSON.stringify([
      { label: "Main Frame", value: "Built-up H-sections" },
      { label: "Purlins", value: "Cold-formed Z & C sections" },
      { label: "Roofing", value: "Bare Galvalume / Color Coated Sheets" },
      { label: "Clear Span", value: "Up to 60 Meters" }
    ])
  },
  { 
    name: 'Grade 8.8 Foundation Bolts', 
    category: 'Foundation bolts', 
    description: 'Anchor bolts for heavy machinery and structural foundations. Available in L-type, J-type, and Plate-type configurations.', 
    image_url: 'https://images.unsplash.com/photo-1530124560612-3f9f813fe60e?q=80&w=800&auto=format&fit=crop',
    specs: JSON.stringify([
      { label: "Diameter", value: "M12 to M100" },
      { label: "Grade", value: "4.6, 5.6, 8.8, 10.9" },
      { label: "Length", value: "Up to 3000mm" },
      { label: "Finish", value: "Plain / Zinc Plated / Blackened" }
    ])
  }
];

// Seed initially if empty or forced reset (for demo)
db.prepare('DELETE FROM products').run();
const insert = db.prepare('INSERT INTO products (name, category, description, image_url, specs) VALUES (?, ?, ?, ?, ?)');
initialProducts.forEach(p => insert.run(p.name, p.category, p.description, p.image_url, p.specs));

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // --- API Routes ---

  // Auth
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ token, user: { email: user.email } });
  });

  // Products
  app.get('/api/products', (req, res) => {
    const products = db.prepare('SELECT * FROM products ORDER BY created_at DESC').all();
    res.json(products);
  });

  app.get('/api/products/:id', (req, res) => {
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  app.post('/api/products', (req, res) => {
    // Basic auth check placeholder (use middleware in real app)
    const { name, category, description, specs, image_url } = req.body;
    const result = db.prepare('INSERT INTO products (name, category, description, specs, image_url) VALUES (?, ?, ?, ?, ?)')
      .run(name, category, description, specs, image_url);
    res.json({ id: result.lastInsertRowid });
  });

  app.delete('/api/products/:id', (req, res) => {
    db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  });

  // Testimonials
  app.get('/api/testimonials', (req, res) => {
    const testimonials = db.prepare('SELECT * FROM testimonials').all();
    res.json(testimonials);
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => res.sendFile(path.join(distPath, 'index.html')));
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
