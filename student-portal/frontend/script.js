// ============================================================
// Student Service Portal — Frontend JavaScript
// Handles: Nav, API calls, Form submit, Admin page
// ============================================================

// Base URL for backend API
const API_BASE = 'http://localhost:3000/api';

// ── Hamburger Menu Toggle ──────────────────────────────────────
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });
  }
}

// ── Active Nav Link Highlight ──────────────────────────────────
function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });
}

// ── Show Alert Message ─────────────────────────────────────────
function showAlert(containerId, type, message) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.className = `alert alert-${type}`;
  container.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span> ${message}`;

  // Trigger animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => container.classList.add('show'));
  });

  // Auto-hide after 5 seconds
  setTimeout(() => {
    container.classList.remove('show');
  }, 5000);
}

// ── Contact Form Submit ────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.textContent;

    // Get form values
    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Frontend validation
    if (!name || !email || !message) {
      showAlert('formAlert', 'error', 'Please fill in all fields.');
      return;
    }

    // Email format check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert('formAlert', 'error', 'Please enter a valid email address.');
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      // POST request to backend
      const response = await fetch(`${API_BASE}/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      const data = await response.json();

      if (data.success) {
        showAlert('formAlert', 'success', 'Message sent successfully! We\'ll get back to you soon.');
        form.reset();
      } else {
        showAlert('formAlert', 'error', data.message || 'Something went wrong. Try again.');
      }
    } catch (err) {
      showAlert('formAlert', 'error', 'Cannot connect to server. Make sure the backend is running.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
}

// ── Admin Page: Load Contacts ──────────────────────────────────
async function loadContacts() {
  const tbody     = document.getElementById('contactsBody');
  const countEl   = document.getElementById('totalCount');
  const loadingEl = document.getElementById('loadingSpinner');
  const emptyEl   = document.getElementById('emptyState');

  if (!tbody) return; // Not on admin page

  // Show loading spinner
  if (loadingEl) loadingEl.style.display = 'block';
  if (emptyEl) emptyEl.style.display = 'none';
  tbody.innerHTML = '';

  try {
    const response = await fetch(`${API_BASE}/contacts`);
    const data = await response.json();

    if (loadingEl) loadingEl.style.display = 'none';

    if (!data.success || data.contacts.length === 0) {
      // Show empty state
      if (emptyEl) emptyEl.style.display = 'block';
      if (countEl) countEl.textContent = '0';
      return;
    }

    // Update count badge
    if (countEl) countEl.textContent = data.contacts.length;

    // Render rows in reverse order (newest first)
    const contacts = [...data.contacts].reverse();

    contacts.forEach((contact, index) => {
      const row = document.createElement('tr');
      row.style.animationDelay = `${index * 0.05}s`;
      row.classList.add('fade-up');

      const date = new Date(contact.submittedAt);
      const formatted = date.toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });

      row.innerHTML = `
        <td><strong>#${index + 1}</strong></td>
        <td><strong>${escapeHtml(contact.name)}</strong></td>
        <td>${escapeHtml(contact.email)}</td>
        <td>${escapeHtml(contact.message)}</td>
        <td><span class="badge badge-amber">${formatted}</span></td>
        <td>
          <button class="btn btn-danger" onclick="deleteContact(${contact.id})">Delete</button>
        </td>
      `;
      tbody.appendChild(row);
    });

  } catch (err) {
    if (loadingEl) loadingEl.style.display = 'none';
    tbody.innerHTML = `
      <tr><td colspan="6" style="text-align:center;padding:2rem;color:#e74c3c;">
        ⚠ Could not connect to server. Make sure the backend is running on port 3000.
      </td></tr>
    `;
  }
}

// ── Admin Page: Delete Contact ─────────────────────────────────
async function deleteContact(id) {
  if (!confirm('Delete this submission? This cannot be undone.')) return;

  try {
    const response = await fetch(`${API_BASE}/contacts/${id}`, {
      method: 'DELETE'
    });
    const data = await response.json();

    if (data.success) {
      loadContacts(); // Reload table
    } else {
      alert('Delete failed: ' + data.message);
    }
  } catch (err) {
    alert('Server error. Please try again.');
  }
}

// ── Login Validation ───────────────────────────────────────────
function initLoginForm() {
  const form = document.getElementById('loginForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    // Basic credential check (frontend-only validation)
    if (username === 'admin' && password === '1234') {
      // Store login state in sessionStorage
      sessionStorage.setItem('isLoggedIn', 'true');
      sessionStorage.setItem('adminUser', username);

      showAlert('loginAlert', 'success', 'Login successful! Redirecting…');

      // Redirect to admin page after brief delay
      setTimeout(() => {
        window.location.href = 'admin.html';
      }, 1200);
    } else {
      showAlert('loginAlert', 'error', 'Invalid credentials. Use: admin / 1234');
    }
  });
}

// ── Guard Admin Page ───────────────────────────────────────────
function guardAdminPage() {
  const isAdmin = document.getElementById('adminPage');
  if (!isAdmin) return;

  if (sessionStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
  }
}

// ── Logout ─────────────────────────────────────────────────────
function logout() {
  sessionStorage.removeItem('isLoggedIn');
  sessionStorage.removeItem('adminUser');
  window.location.href = 'login.html';
}

// ── Utility: Escape HTML ───────────────────────────────────────
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ── Initialize Everything on DOM Ready ────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  setActiveNav();
  initContactForm();
  initLoginForm();
  guardAdminPage();

  // Load contacts only on admin page
  if (document.getElementById('contactsBody')) {
    loadContacts();
  }
});
