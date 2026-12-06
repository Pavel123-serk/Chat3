'use strict';

const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const messageBox = document.getElementById('form-message');

function showFormMessage(message, type = 'error') {
  if (!messageBox) return;
  messageBox.textContent = message;
  messageBox.className = `form-message ${type}`;
}

async function submitAuth(url, payload, button) {
  button.disabled = true;
  button.dataset.originalText = button.textContent;
  button.textContent = 'Please wait…';

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const text = await response.text();

    if (!response.ok) {
      throw new Error(text || 'Something went wrong. Please try again.');
    }

    return text;
  } finally {
    button.disabled = false;
    button.textContent = button.dataset.originalText || 'Submit';
  }
}

registerForm?.addEventListener('submit', async event => {
  event.preventDefault();
  showFormMessage('');

  const login = registerForm.elements.login.value.trim();
  const password = registerForm.elements.password.value;
  const passwordRepeat = registerForm.elements.passwordRepeat.value;

  if (password !== passwordRepeat) {
    showFormMessage('Passwords do not match.');
    return;
  }

  const button = registerForm.querySelector('button[type="submit"]');

  try {
    await submitAuth('/api/register', { login, password }, button);
    window.location.assign('/login?registered=1');
  } catch (error) {
    showFormMessage(error.message);
  }
});

loginForm?.addEventListener('submit', async event => {
  event.preventDefault();
  showFormMessage('');

  const login = loginForm.elements.login.value.trim();
  const password = loginForm.elements.password.value;
  const button = loginForm.querySelector('button[type="submit"]');

  try {
    await submitAuth('/api/login', { login, password }, button);
    window.location.assign('/');
  } catch (error) {
    showFormMessage(error.message);
  }
});

if (new URLSearchParams(window.location.search).has('registered')) {
  showFormMessage('Account created. You can now log in.', 'success');
}
