const express = require('express');
const router = express.Router();
const storage = require('../utils/storage');
const { requireAuth } = require('../middleware/auth');

// All dashboard routes require authentication
router.use(requireAuth);

// Dashboard page
router.get('/', (req, res) => {
  const tickets = storage.getUserTickets(req.session.user.id);
  
  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    inProgress: tickets.filter(t => t.status === 'in_progress').length,
    closed: tickets.filter(t => t.status === 'closed').length
  };
  
  res.render('pages/dashboard.twig', {
    title: 'Dashboard - Ticketly',
    tickets: tickets,
    stats: stats,
    success: req.session.successMessage || null,
    error: req.session.errorMessage || null
  });
  
  delete req.session.successMessage;
  delete req.session.errorMessage;
});

// Create ticket
router.post('/tickets', (req, res) => {
  const { title, description, priority, category, status } = req.body;
  
  if (!title || !description) {
    req.session.errorMessage = 'Title and description are required';
    return res.redirect('/dashboard');
  }
  
  storage.createTicket(req.session.user.id, {
    title,
    description,
    priority: priority || 'medium',
    category: category || 'general',
    status: status || 'open'
  });
  
  req.session.successMessage = 'Ticket created successfully!';
  res.redirect('/dashboard');
});

// Update ticket
router.post('/tickets/:id/update', (req, res) => {
  const { title, description, priority, category, status } = req.body;
  
  if (!title || !description) {
    req.session.errorMessage = 'Title and description are required';
    return res.redirect('/dashboard');
  }
  
  storage.updateTicket(req.session.user.id, req.params.id, {
    title,
    description,
    priority,
    category,
    status
  });
  
  req.session.successMessage = 'Ticket updated successfully!';
  res.redirect('/dashboard');
});

// Delete ticket
router.post('/tickets/:id/delete', (req, res) => {
  storage.deleteTicket(req.session.user.id, req.params.id);
  req.session.successMessage = 'Ticket deleted successfully!';
  res.redirect('/dashboard');
});

module.exports = router;