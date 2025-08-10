const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');
const User = require('./User'); // Import your model

const app = express();
const PORT = 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true })); // Parses form data
app.use(express.json()); // Parses JSON data
app.use(express.static(path.join(__dirname, 'public')));


// Routes
app.get('/', (req, res) => res.render('login', { error: null }));
app.get('/signup', (req, res) => res.render('signup', { error: null }));

// Signup route
app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.render('signup', { error: 'All fields are required.' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('signup', { error: 'Email already registered. Please log in.' });
    }

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.render('signup', { error: 'Something went wrong, please try again.' });
  }
});

// Login route
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render('login', { error: 'Email and password are required.' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.render('login', { error: 'User not found please sign up first.' });
    }

    if (user.password !== password) {
      return res.render('login', { error: 'Incorrect password. Please try again.' });
    }

    res.render('success', { name: user.name, email: user.email });

  } catch (err) {
    console.error(err);
    res.render('login', { error: 'Something went wrong, please try again.' });
  }
});

// 404 handler
app.use((req, res) => res.status(404).send('Page Not Found'));

// Connect to MongoDB and start server
mongoose.connect('mongodb://127.0.0.1:27017/mydatabase')
  .then(() => {
    console.log('✅ MongoDB Connected');
    app.listen(PORT, () => {
      console.log(`✅ Server running at http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));
