const express = require('express');
const router = express.Router();
const storage = require('../utils/storage');
const { redirectIfAuth } = require('../middleware/auth');

// Login page
router.get('/login', redirectIfAuth, (req, res) => {
  res.render('pages/login.twig', {
    title: 'Login - Ticketly',
    error: req.session.loginError || null
  });
  delete req.session.loginError;
});

// Login POST
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // Validation
  if (!email || !password) {
    req.session.loginError = 'Email and password are required';
    return res.redirect('/auth/login');
  }
  
  const user = storage.getUserByEmail(email);
  
  if (!user || user.password !== password) {
    req.session.loginError = 'Invalid email or password';
    return res.redirect('/auth/login');
  }
  
  // Set session
  req.session.user = {
    id: user.id,
    name: user.name,
    email: user.email
  };
  
  res.redirect('/dashboard');
});

// Signup page
router.get('/signup', redirectIfAuth, (req, res) => {
  res.render('pages/signup.twig', {
    title: 'Sign Up - Ticketly',
    error: req.session.signupError || null
  });
  delete req.session.signupError;
});

// Signup POST
router.post('/signup', (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  
  // Validation
  if (!name || !email || !password || !confirmPassword) {
    req.session.signupError = 'All fields are required';
    return res.redirect('/auth/signup');
  }
  
  if (password !== confirmPassword) {
    req.session.signupError = 'Passwords do not match';
    return res.redirect('/auth/signup');
  }
  
  if (password.length < 6) {
    req.session.signupError = 'Password must be at least 6 characters';
    return res.redirect('/auth/signup');
  }
  
  // Check if email exists
  if (storage.getUserByEmail(email)) {
    req.session.signupError = 'Email already registered';
    return res.redirect('/auth/signup');
  }
  
  // Create user
  const user = storage.createUser({ name, email, password });
  
  // Set session
  req.session.user = {
    id: user.id,
    name: user.name,
    email: user.email
  };
  
  res.redirect('/dashboard');
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
    }
    res.redirect('/');
  });
});

module.exports = router;