// Mock Database - In production, replace with real database (MongoDB, PostgreSQL, etc.)

const users = new Map();
const tickets = new Map();

module.exports = {
  // User operations
  createUser(userData) {
    const user = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      password: userData.password, // In production, hash this with bcrypt!
      createdAt: new Date().toISOString()
    };
    users.set(user.id, user);
    return user;
  },

  getUserByEmail(email) {
    return Array.from(users.values()).find(u => u.email === email);
  },

  getUserById(id) {
    return users.get(id);
  },

  // Ticket operations
  createTicket(userId, ticketData) {
    const ticket = {
      id: Date.now(),
      userId: userId,
      ...ticketData,
      createdAt: new Date().toISOString()
    };
    
    if (!tickets.has(userId)) {
      tickets.set(userId, []);
    }
    
    tickets.get(userId).push(ticket);
    return ticket;
  },

  getUserTickets(userId) {
    return tickets.get(userId) || [];
  },

  getTicketById(userId, ticketId) {
    const userTickets = tickets.get(userId) || [];
    return userTickets.find(t => t.id === parseInt(ticketId));
  },

  updateTicket(userId, ticketId, ticketData) {
    const userTickets = tickets.get(userId) || [];
    const index = userTickets.findIndex(t => t.id === parseInt(ticketId));
    
    if (index !== -1) {
      userTickets[index] = {
        ...userTickets[index],
        ...ticketData
      };
      return userTickets[index];
    }
    return null;
  },

  deleteTicket(userId, ticketId) {
    const userTickets = tickets.get(userId) || [];
    const filtered = userTickets.filter(t => t.id !== parseInt(ticketId));
    tickets.set(userId, filtered);
    return true;
  }
};