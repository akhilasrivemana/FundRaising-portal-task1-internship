// Dummy intern data
const internData = {
  name: 'Akhila Sri',
  referralCode: 'akhilasri2025',
  donations: 12500
};

// Save name and navigate to dashboard
function enterPortal() {
  const nameInput = document.getElementById('internName').value.trim();
  if (nameInput !== '') {
    localStorage.setItem('internName', nameInput);
    // Optional: Modify referral code dynamically
    localStorage.setItem('referralCode', nameInput.toLowerCase().replace(/\s+/g, '') + '2025');
    localStorage.setItem('donations', internData.donations);
    window.location.href = 'dashboard.html';
  } else {
    alert('Please enter your name.');
  }
}

// Render dashboard values
function loadDashboard() {
  const name = localStorage.getItem('internName') || internData.name;
  const code = localStorage.getItem('referralCode') || internData.referralCode;
  const amount = localStorage.getItem('donations') || internData.donations;

  document.getElementById('intern-name').textContent = name;
  document.getElementById('ref-code').textContent = code;
  document.getElementById('donations').textContent = amount;
}

// Back navigation
function goBack() {
  window.location.href = 'index.html';
}

// If on dashboard.html, run loadDashboard
if (window.location.pathname.includes('dashboard.html')) {
  window.addEventListener('DOMContentLoaded', loadDashboard);
}
