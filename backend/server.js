const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer setup for profile picture uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// Team data (in-memory for demo)
let team = [
  { name: 'Ekeneji Tanaka Gomo', role: 'Lead & Founder (Strongest Rank)', img: '/uploads/ekeneji.jpg' },
  { name: 'Tinayeishe Bright Toga', role: 'Member', img: '/uploads/tinayeishe.jpg' },
  { name: 'Desmond Kwaramba', role: 'Member', img: '/uploads/desmond.jpg' }
];

// Contact info
let contact = {
  phone: '0783031650',
  email: 'ApexMountainTechnologies@gmail.com',
  location: 'Harare, Zimbabwe'
};

// Get team members
app.get('/api/team', (req, res) => {
  res.json(team);
});

// Update team member image
app.post('/api/team/:name/photo', upload.single('photo'), (req, res) => {
  const member = team.find(m => m.name === req.params.name);
  if (member && req.file) {
    member.img = '/uploads/' + req.file.filename;
    return res.json({ success: true, img: member.img });
  }
  res.status(400).json({ success: false });
});

// Get contact info
app.get('/api/contact', (req, res) => {
  res.json(contact);
});

// Update contact info
app.post('/api/contact', (req, res) => {
  const { phone, email, location } = req.body;
  if (phone) contact.phone = phone;
  if (email) contact.email = email;
  if (location) contact.location = location;
  res.json(contact);
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
