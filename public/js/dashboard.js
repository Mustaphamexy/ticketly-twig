// public/js/dashboard.js
// Dashboard functionality

let isEditing = false;
let editingTicketId = null;

function toggleForm() {
  const formContainer = document.getElementById('formContainer');
  const toggleBtn = document.getElementById('toggleFormBtn');
  
  if (formContainer.classList.contains('hidden')) {
    formContainer.classList.remove('hidden');
    toggleBtn.textContent = 'Cancel';
    resetForm();
  } else {
    formContainer.classList.add('hidden');
    toggleBtn.textContent = 'New Ticket';
    resetForm();
  }
}

function resetForm() {
  const form = document.getElementById('ticketForm');
  const submitText = document.getElementById('formSubmitText');
  
  form.action = '/dashboard/tickets';
  form.reset();
  submitText.textContent = 'Create Ticket';
  isEditing = false;
  editingTicketId = null;
}

function editTicket(id, title, description, priority, category, status) {
  const formContainer = document.getElementById('formContainer');
  const toggleBtn = document.getElementById('toggleFormBtn');
  const form = document.getElementById('ticketForm');
  const submitText = document.getElementById('formSubmitText');
  
  // Show form
  formContainer.classList.remove('hidden');
  toggleBtn.textContent = 'Cancel';
  
  // Set form action to update endpoint
  form.action = `/dashboard/tickets/${id}/update`;
  
  // Populate form fields
  document.getElementById('title').value = title;
  document.getElementById('description').value = description;
  document.getElementById('priority').value = priority;
  document.getElementById('category').value = category;
  document.getElementById('status').value = status;
  
  submitText.textContent = 'Update Ticket';
  isEditing = true;
  editingTicketId = id;
  
  // Scroll to form
  formContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}