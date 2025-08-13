import express from 'express';
import cors from 'cors';
import path from 'path';
import { LowSync } from 'lowdb';
import { JSONFileSync } from 'lowdb/node';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'dist')));

// Initialize database
const adapter = new JSONFileSync('db.json');
const db = new LowSync(adapter);

// Initialize database with default data
db.read();
db.data ||= { companies: [], applications: [] };

// Seed some initial data if empty
if (db.data.companies.length === 0) {
  db.data.companies = [
    {
      id: 1,
      name: "Google",
      role: "Software Engineer",
      ctc: "₹25,00,000",
      deadline: "2024-03-15",
      description: "Join Google as a Software Engineer and work on cutting-edge technologies.",
      location: "Bangalore",
      requirements: "Computer Science degree, Strong coding skills"
    },
    {
      id: 2,
      name: "Microsoft",
      role: "Full Stack Developer",
      ctc: "₹22,00,000",
      deadline: "2024-03-20",
      description: "Build scalable web applications at Microsoft.",
      location: "Hyderabad",
      requirements: "3+ years experience, React, Node.js"
    },
    {
      id: 3,
      name: "Amazon",
      role: "Data Analyst",
      ctc: "₹18,00,000",
      deadline: "2024-03-25",
      description: "Analyze data to drive business decisions at Amazon.",
      location: "Mumbai",
      requirements: "Statistics background, SQL, Python"
    }
  ];
  db.data.applications = [];
  db.write();
}

// API Routes

// Companies
app.get('/api/companies', (req, res) => {
  db.read();
  res.json(db.data.companies);
});

app.post('/api/companies', (req, res) => {
  db.read();
  const newCompany = {
    id: Date.now(),
    ...req.body
  };
  db.data.companies.push(newCompany);
  db.write();
  res.status(201).json(newCompany);
});

app.delete('/api/companies/:id', (req, res) => {
  db.read();
  const id = parseInt(req.params.id);
  const index = db.data.companies.findIndex(c => c.id === id);
  if (index !== -1) {
    db.data.companies.splice(index, 1);
    // Remove related applications
    db.data.applications = db.data.applications.filter(app => app.companyId !== id);
    db.write();
    res.json({ message: 'Company deleted successfully' });
  } else {
    res.status(404).json({ error: 'Company not found' });
  }
});

// Applications
app.get('/api/applications', (req, res) => {
  db.read();
  res.json(db.data.applications);
});

app.post('/api/applications', (req, res) => {
  db.read();
  // Check if already applied
  const existingApplication = db.data.applications.find(
    app => app.companyId === req.body.companyId && app.studentName === req.body.studentName
  );
  
  if (existingApplication) {
    return res.status(400).json({ error: 'Already applied to this company' });
  }

  const newApplication = {
    id: Date.now(),
    ...req.body,
    status: 'Applied',
    appliedDate: new Date().toISOString().split('T')[0]
  };
  db.data.applications.push(newApplication);
  db.write();
  res.status(201).json(newApplication);
});

app.put('/api/applications/:id', (req, res) => {
  db.read();
  const id = parseInt(req.params.id);
  const applicationIndex = db.data.applications.findIndex(app => app.id === id);
  
  if (applicationIndex !== -1) {
    db.data.applications[applicationIndex] = {
      ...db.data.applications[applicationIndex],
      ...req.body
    };
    db.write();
    res.json(db.data.applications[applicationIndex]);
  } else {
    res.status(404).json({ error: 'Application not found' });
  }
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});