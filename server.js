const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3001'],
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(express.json());

const DB_FILE = './db.json';

function readDb() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get('/users', (req, res) => {
  const db = readDb();

  res.json(db.users);
});

app.get('/getMe', (req, res) => {
  const db = readDb();

  res.json(db.users.find(u => u.name === 'Test'));
});


app.get('/roles', (req, res) => {
  const db = readDb();

  res.json(db.roles);
});

app.get('/users/:id/roles', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const db = readDb();
  const user = db.users.find(u => u.id === userId);

  if (!user) return res.status(404).json({ error: 'User not found' });

  const userRoles = db.roles.filter(role => user.roles.includes(role.id));
  res.json(userRoles);
});

app.patch('/users/:id/roles', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const { roles } = req.body;
  const db = readDb();
  const user = db.users.find(u => u.id === userId);

  if (!user) return res.status(404).json({ error: 'User not found' });

  user.roles = roles;
  writeDb(db);
  res.json(user);
});

if (require.main === module) {
  app.listen(3000, () => console.log('Server running on port 3000'));
}

module.exports = app;
