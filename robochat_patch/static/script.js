// alert('Welcome to Chat!');
// const socket = io();
// const messages = document.getElementById('messages');
// const form = document.getElementById('form');
// const input = document.getElementById('input');

// socket.on('all_messages', function(msgArray) {
//     msgArray. forEach(msg => {
//         let item = document.createElement('li');
//         item.textContent = msg.login + ': ' + msg.content;
//         messages.appendChild(item);
//     });
//     window.scrollTo(0, document.body.scrollHeight);
// });

// form.addEventListener('submit', function (e) {
//     e.preventDefault();

//     const message = input.value.trim();

//     if (message) {
//         socket.emit('new_message', message);
//         input.value = '';
//     }
// });

// socket.on('message', function (data) {
//     const item = document.createElement('li');

//     item.textContent = `${data.username}: ${data.message}`;

//     messages.appendChild(item);

//     window.scrollTo(0, document.body.scrollHeight);
// });

// function changeNickname() {
//     const nickname = prompt('Choose your nickname');

//     if (nickname && nickname.trim()) {
//         socket.emit('set_username', nickname.trim());
//     }
// }

// changeNickname();


// const socket = io();

// const messages = document.getElementById('messages');
// const form = document.getElementById('form');
// const input = document.getElementById('input');

// // Добавление сообщения на страницу
// function addMessage(username, content) {
//     const item = document.createElement('li');

//     item.textContent = `${username}: ${content}`;

//     messages.appendChild(item);

//     window.scrollTo(0, document.body.scrollHeight);
// }

// // Получение истории сообщений
// socket.on('all_messages', (msgArray) => {
//     messages.innerHTML = '';

//     msgArray.forEach(msg => {
//         addMessage(msg.login, msg.content);
//     });
// });

// // Отправка сообщения
// form.addEventListener('submit', (event) => {
//     event.preventDefault();

//     const message = input.value.trim();

//     if (!message) return;

//     socket.emit('new_message', message);

//     input.value = '';
// });

// // Получение новых сообщений
// socket.on('message', (data) => {
//     addMessage(data.username, data.message);
// });

// // Проверка подключения
// socket.on('connect', () => {
//     console.log('Connected to RoboChat');
// });

// // Ошибка авторизации
// socket.on('connect_error', (error) => {
//     if (error.message === 'Unauthorized') {
//         window.location.replace('/login');
//     }
// });


const socket = io({
    auth: {
        cookie: document.cookie
    }
});

const messages = document.getElementById('messages');
const form = document.getElementById('form');
const input = document.getElementById('input');
const logout = document.getElementById('logout');

// Add a message to the chat
function addMessage(username, content) {
    const item = document.createElement('li');

    item.textContent = `${username}: ${content}`;

    messages.appendChild(item);

    window.scrollTo(0, document.body.scrollHeight);
}

// Receive message history
socket.on('all_messages', (msgArray) => {
    messages.innerHTML = '';

    msgArray.forEach((msg) => { 
        addMessage(msg.login, msg.content);
    });
});

logout.addEventListener('click', async () => {
    try {
        await fetch('/api/logout', { method: 'POST' });
    } finally {
        window.location.assign('/login');
    }
});

// Send a message
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const message = input.value.trim();

    if (!message) return;

    socket.emit('new_message', message);

    input.value = '';
});

// Receive new messages
socket.on('message', (data) => {
    addMessage(data.username, data.message);
});

// Check connection
socket.on('connect', () => {
    console.log('Connected to RoboChat');
});

// Check authorization
socket.on('connect_error', (error) => {
    if (error.message === 'Unauthorized') {
        window.location.replace('/login');
    }
});

// Change nickname
function changeNickname() {
    const nickname = prompt('Choose your nickname');

    if (nickname && nickname.trim()) {
        socket.emit('set_username', nickname.trim());
    }
}
