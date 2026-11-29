import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES, INDUSTRIES_SERVED } from './src/data/productsData';
import { INDIA_STATE_COVERAGE } from './src/data/indiaLocationsData';
import { ALL_INDUSTRIES_LIST, KNOWLEDGE_ARTICLES } from './src/data/knowledgeData';
import {
  TIER1_COUNTRIES,
  MIDDLE_EAST_COUNTRIES,
  UAE_EMIRATES,
  AFRICA_COUNTRIES,
  EXPORT_REGIONS,
} from './src/data/internationalLocationsData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // In-memory inquiry store for backend persistence demo
  const inquiriesLog: any[] = [];

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), app: 'Sony Engineers Backend' });
  });

  // Products API
  app.get('/api/products', (req, res) => {
    const { category } = req.query;
    if (category && category !== 'all') {
      const filtered = PRODUCTS_DATA.filter((p) => p.category === category);
      return res.json({ category, count: filtered.length, products: filtered });
    }
    res.json({ categories: PRODUCT_CATEGORIES, count: PRODUCTS_DATA.length, products: PRODUCTS_DATA });
  });

  app.get('/api/products/:id', (req, res) => {
    const product = PRODUCTS_DATA.find((p) => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  // Industries API
  app.get('/api/industries', (req, res) => {
    res.json({ featured: INDUSTRIES_SERVED, all: ALL_INDUSTRIES_LIST });
  });

  // India Locations API (10 States, 57 Cities)
  app.get('/api/locations', (req, res) => {
    res.json({
      statesCount: INDIA_STATE_COVERAGE.length,
      totalCities: INDIA_STATE_COVERAGE.reduce((acc, s) => acc + s.cities.length, 0),
      states: INDIA_STATE_COVERAGE,
    });
  });

  app.get('/api/locations/:stateSlug', (req, res) => {
    const state = INDIA_STATE_COVERAGE.find((s) => s.id === req.params.stateSlug.toLowerCase());
    if (!state) {
      return res.status(404).json({ error: 'State coverage not found' });
    }
    res.json(state);
  });

  app.get('/api/locations/:stateSlug/:citySlug', (req, res) => {
    const state = INDIA_STATE_COVERAGE.find((s) => s.id === req.params.stateSlug.toLowerCase());
    if (!state) {
      return res.status(404).json({ error: 'State coverage not found' });
    }
    const city = state.cities.find((c) => c.slug === req.params.citySlug.toLowerCase());
    if (!city) {
      return res.status(404).json({ error: 'City coverage not found' });
    }
    res.json({ state: { id: state.id, name: state.stateName }, city });
  });

  // International Export Markets API
  app.get('/api/export/regions', (req, res) => {
    res.json(EXPORT_REGIONS);
  });

  app.get('/api/export/markets', (req, res) => {
    const { region } = req.query;
    if (region === 'tier-1') return res.json(TIER1_COUNTRIES);
    if (region === 'middle-east') return res.json(MIDDLE_EAST_COUNTRIES);
    if (region === 'uae-emirates') return res.json(UAE_EMIRATES);
    if (region === 'africa') return res.json(AFRICA_COUNTRIES);

    res.json({
      tier1: TIER1_COUNTRIES,
      middleEast: MIDDLE_EAST_COUNTRIES,
      uaeEmirates: UAE_EMIRATES,
      africa: AFRICA_COUNTRIES,
    });
  });

  app.get('/api/export/market/:slug', (req, res) => {
    const slug = req.params.slug.toLowerCase();
    const all = [
      ...TIER1_COUNTRIES,
      ...MIDDLE_EAST_COUNTRIES,
      ...UAE_EMIRATES,
      ...AFRICA_COUNTRIES,
    ];
    const found = all.find((m) => m.slug === slug);
    if (!found) {
      return res.status(404).json({ error: 'International export market not found' });
    }
    res.json(found);
  });

  // Knowledge Centre API
  app.get('/api/knowledge', (req, res) => {
    res.json(KNOWLEDGE_ARTICLES);
  });

  // Inquiry Submission API Backend
  app.post('/api/inquiries', (req, res) => {
    const { fullName, companyName, email, mobile, productInterested, quantity, specifications, message } = req.body;
    if (!fullName || !companyName || !email || !mobile) {
      return res.status(400).json({ error: 'Missing required contact fields (fullName, companyName, email, mobile)' });
    }

    const newInquiry = {
      id: `INQ-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      fullName,
      companyName,
      email,
      mobile,
      productInterested: productInterested || 'General Industrial Inquiry',
      quantity: quantity || '10',
      specifications: specifications || '',
      message: message || '',
      submittedAt: new Date().toISOString(),
      status: 'Received & Forwarded to Engineering Sales Desk',
    };

    inquiriesLog.push(newInquiry);

    // Also simulate writing to a backend JSON record if desired
    console.log('[Sony Engineers Backend] New RFQ Received:', newInquiry);

    res.status(201).json({
      success: true,
      message: 'Inquiry successfully registered by Sony Engineers backend server',
      inquiryId: newInquiry.id,
      data: newInquiry,
    });
  });

  app.get('/api/inquiries', (req, res) => {
    res.json({ count: inquiriesLog.length, inquiries: inquiriesLog });
  });

  // Setup Vite middleware in development or serve static in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Sony Engineers Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
