'use strict';

const socket = io();
const messages = document.getElementById('messages');
const form = document.getElementById('form');
const input = document.getElementById('input');
const logout = document.getElementById('logout');
const connection = document.getElementById('connection-status');
const connectionText = document.getElementById('connection-text');
const emptyState = document.getElementById('empty-state');
const sendButton = document.getElementById('send-button');

const renderedMessageIds = new Set();

function updateEmptyState() {
  emptyState?.classList.toggle('visible', messages.children.length === 0);
}

function scrollToLatest() {
  messages.scrollTop = messages.scrollHeight;
}

function addMessage(username, content, id = null) {
  if (id !== null && renderedMessageIds.has(String(id))) return;
  if (id !== null) renderedMessageIds.add(String(id));

  const item = document.createElement('li');
  const author = document.createElement('span');
  const body = document.createElement('span');

  author.className = 'message-author';
  author.textContent = username || 'User';
  body.textContent = content;

  item.append(author, body);
  messages.appendChild(item);
  updateEmptyState();
  scrollToLatest();
}

socket.on('all_messages', messageList => {
  messages.replaceChildren();
  renderedMessageIds.clear();

  if (Array.isArray(messageList)) {
    messageList.forEach(message => {
      addMessage(message.login, message.content, message.msg_id);
    });
  }
  updateEmptyState();
  scrollToLatest();
});

socket.on('message', data => {
  if (!data) return;
  addMessage(data.username, data.message, data.id);
});

socket.on('connect', () => {
  connection?.classList.add('online');
  connection?.classList.remove('offline');
  if (connectionText) connectionText.textContent = 'Connected';
  sendButton.disabled = false;
});

socket.on('disconnect', () => {
  connection?.classList.remove('online');
  connection?.classList.add('offline');
  if (connectionText) connectionText.textContent = 'Reconnecting…';
  sendButton.disabled = true;
});

socket.on('connect_error', error => {
  if (connectionText) connectionText.textContent = 'Connection error';
  if (error.message === 'Unauthorized') {
    window.location.replace('/login');
  }
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message || !socket.connected) return;

  sendButton.disabled = true;
  socket.emit('new_message', message, result => {
    sendButton.disabled = !socket.connected;
    if (result?.ok) {
      input.value = '';
      input.focus();
    } else {
      if (connectionText) connectionText.textContent = result?.error || 'Message failed';
    }
  });
});

logout.addEventListener('click', async () => {
  logout.disabled = true;
  try {
    await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' });
  } finally {
    socket.disconnect();
    window.location.assign('/login');
  }
});

updateEmptyState();
