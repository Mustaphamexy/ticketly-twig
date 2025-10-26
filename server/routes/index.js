const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('pages/landing.twig', {
    title: 'Ticketly - Home'
  });
});

module.exports = router;