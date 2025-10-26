// public/js/toast.js
// Toast notification handler

document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('toast');
  
  if (toast) {
    // Auto-hide after 3 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-10px)';
      
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3000);
  }
});