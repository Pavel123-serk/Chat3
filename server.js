// // const http = require('http');
// // const fs = require('fs');
// // const path = require('path');
// // const db = require('./database');
// // const cookie = require('cookie');
// // const validAuthTokens = [];

// // const indexHtmlFile = fs.readFileSync(path.join(__dirname, 'static', 'index.html'));
// // const scriptFile = fs.readFileSync(path.join(__dirname, 'static', 'script.js'));
// // const authFile = fs.readFileSync(path.join(__dirname, 'static', 'auth.js'));
// // const styleFile = fs.readFileSync(path.join(__dirname, 'static', 'style.css'));
// // const registerFile = fs.readFileSync(path.join(__dirname, 'static', 'register.html'));
// // const loginFile = fs.readFileSync(path.join(__dirname, 'static', 'login.html'));

// // const server = http.createServer((req, res) => {
// //   if (req.method === 'GET') {
// //     switch(req.url) {
// //         case '/': return res.end(indexHtmlFile);
// //         case '/script.js': return res.end(scriptFile);
// //         case '/style.css': return res.end(styleFile);
// //         case '/register': return res.end(registerFile);
// //         case '/login': return res.end(loginFile);
// //         default: return guarded(req, res);
// //     }
// //   }
// //   if(req.method === 'POST') {
// //     switch(req.url) {
// //         case '/api/register': return registerUser(req, res);
// //         case '/api/login': return loginUser(req, res);
// //         default: return guarded(req, res);
// //     }
// //   }          
// //     return res.end('Error 404');
// // });

// // function guarded(req, res) {
// //   const creadentionals = getCredentioals(req.headers?.cookie);
// //   if(!creadentionals) {
// //     res.writeHead(302, {'Location': '/register'});
// //     return res.end();
// //   }
// //   if(req.method === 'GET') {
// //     switch(req.url) {
// //       case '/': return res.end(indexHtmlFile);
// //       case '/script.js': return res.end(scriptFile);
// //     }
// //   }
// //   res.writeHead(404);
// //   return res.end('Error 404');
// // }
// // function getCredentionals(c = '') {
// //   const cookies = cookie.parse(c);
// //   const token = cookies ?. token;
// //   if(!token || !validAuthTokens.includes(token)) return null;
// //   const [user_id, login] = token.split('.');
// //   if(!user_id || !login) return null;
// //   return {user_id, login};
// // }


// // function registerUser(req, res) {
// //   let data = '';
// //   req.on('data', function(chunk) {
// //     data += chunk;
// //   });
// //   req.on('end', async function() {
// //     try {
// //       const user = JSON.parse(data);
// //       if(!user.login || !user.password) {
// //         return res.end('User alaredy exist');
      
// //       }
// //       await db.addUser(user);
// //       return res.end('Error: ' + e);
// //     }
// //     catch(e) {
// //       return res.end('Error: ' + e);
// //     }
// //   });
// // }

// // function login(req, res) {
// //   let data = '';
// //   req.on('data', function(chunk) {
// //     data += chunk;
// //   });
// //   req.on('end', function() {
// //     console.log(data)
// //   });
// // }

// // function login(req, res) {
// //   let data = "";
// //   req.on('data', function(chunk) {
// //     data += chunk;
// //   });
// //   req.on('end', async function() {
// //     try {
// //       const user = JSON.parse(data);
// //       const token = await db.getAuthToken(user);
// //       validAuthTokens.push(token);
// //       res.writeHead(200);
// //       res.end(token);
// //     }
// //     catch(e) {
// //       res.writeHead(500);
// //       return res.end('Error: ' + e);
// //     }
// //   });
// // }

// // server.listen(3000);

// // const { Server } = require("socket.io");
// // const io = new Server(server);

// // io.on('connection', async (socket) => {
// //   console.log('a user connected. id - ' + socket.id);

// //   let userNickname = 'admin';
// //   let messages = await db.getMessages();

// //   socket.emit('all_messages', messages);

// //   socket.on('new_message', (message) => {
// //     db.addMessage(message, 1);
// //     io.emit('message', userNickname + ' : ' + message);
// //   });
// // });

// const http = require('http');
// const fs = require('fs');
// const path = require('path');
// const db = require('./database');
// const cookie = require('cookie');

// const validAuthTokens = [];

// const indexHtmlFile = fs.readFileSync(path.join(__dirname, 'static', 'index.html'));
// const scriptFile = fs.readFileSync(path.join(__dirname, 'static', 'script.js'));
// const authFile = fs.readFileSync(path.join(__dirname, 'static', 'auth.js'));
// const styleFile = fs.readFileSync(path.join(__dirname, 'static', 'style.css'));
// const registerFile = fs.readFileSync(path.join(__dirname, 'static', 'register.html'));
// const loginFile = fs.readFileSync(path.join(__dirname, 'static', 'login.html'));

// const server = http.createServer((req, res) => {
//   if(req.method === 'GET') {
//     switch(req.url) {
//       case '/register': return res.end(registerFile);
//       case '/login': return res.end(loginFile);
//       case '/auth.js': return res.end(authFile);
//       case '/style.css': return res.end(styleFile);
//       default: return guarded(req, res);
//     }
//   }
//   if(req.method === 'POST') {
//     switch(req.url) {
//       case '/api/register': return registerUser(req, res);
//       case '/api/login': return login(req, res);
//       default: return guarded(req, res);
//     }
//   }
// });

// function guarded(req, res) {
//   const credentionals = getCredentionals(req);

//   if (!credentionals) {
//     res.writeHead(302, {
//       'Location': '/register'
//     });
//     return res.end();
//   }

//   if (req.method === 'GET') {
//     switch (req.url) {
//       case '/':
//         return res.end(indexHtmlFile);

//       case '/script.js':
//         return res.end(scriptFile);
//     }
//   }

//   res.writeHead(404);
//   return res.end('Error 404');
// }

// function getCredentionals(req) {
//   const cookies = cookie.parse(req.headers?.cookie || '');
//   const token = cookies?.token;
//   if(!token || !validAuthTokens.includes(token)) return null;
//   const [user_id, login] = token.split('.');
//   if(!user_id || !login) return null;
//   return {user_id, login};
// }

// function registerUser(req, res) {
//     let data = '';
//     req.on('data', function(chunk) {
//         data += chunk;
//     });
//     req.on('end', async function() {
//       try {
//         const user = JSON.parse(data);
//         if(!user.login || !user.password) {
//           return res.end('Empty login or password');
//         }
//         if(await db.isUserExist(user.login)) {
//           return res.end('User already exist');
//         }
//         await db.addUser(user);
//         return res.end('Registeration is successfull');
//       }
//       catch(e) {
//         res.writeHead(500);
//         return res.end('Error: ' + e);
//       }
//     });
// }

// function login(req, res) {
//   let data = '';
//   req.on('data', function(chunk) {
//       data += chunk;
//   });
//   req.on('end', async function() {
//     try {
//       const user = JSON.parse(data);
//       const token = await db.getAuthToken(user);
//       validAuthTokens.push(token);
//       res.writeHead(200, {
//     'Set-Cookie': cookie.serialize('token', token, {
//         httpOnly: true,
//         sameSite: 'lax',
//         path: '/',
//         maxAge: 60 * 60 * 24 * 7
//     })
// });

// res.end('Login successful');
//     }
//     catch(e) {
//       res.writeHead(500);
//       return res.end('Error: ' + e);
//     }
//   });
// }

// const { Server } = require("socket.io");
// const io = new Server(server);

// // db.initDatabase()
// //     .then(() => {
// //         server.listen(3000, () => {
// //             console.log('Server running on port 3000');
// //         });
// //     })
// //     .catch((error) => {
// //         console.error('Database initialization failed:', error);
// //     });

// io.use((socket, next) => {
//   const cookie = socket.handshake. auth. cookie;
//   const credentionals = getCredentionals(cookie);
//   if(!credentionals) {
//     next(new Error("no auth"));
//   }
//   socket.credentionals = credentionals;
//   next();
// });
//   let userId = socket.credentionals.user_id;
//   let userNickname = 'admin';
//   let messages = await db.getMessages();

//   socket.emit('all_messages', messages);

//   socket.on('new_message', (message) => {
//     db.addMessage(message, userId);
//     io.emit('message', userNickname + ': ' + message);
// });


const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Server } = require('socket.io');
const db = require('./database');

const PORT = process.env.PORT || 3000;

// Хранилище авторизованных пользователей
const sessions = new Map();

// Папка со статическими файлами
const staticDir = path.join(__dirname, 'static');

// Страницы сайта
const pages = {
    '/': {
        file: 'index.html',
        type: 'text/html; charset=utf-8',
        protected: true
    },
    '/login': {
        file: 'login.html',
        type: 'text/html; charset=utf-8'
    },
    '/register': {
        file: 'register.html',
        type: 'text/html; charset=utf-8'
    },
    '/style.css': {
        file: 'style.css',
        type: 'text/css; charset=utf-8'
    },
    '/auth.js': {
        file: 'auth.js',
        type: 'text/javascript; charset=utf-8'
    },
    '/script.js': {
        file: 'script.js',
        type: 'text/javascript; charset=utf-8',
        protected: true
    }
};

// Чтение статических файлов
function readStaticFile(fileName) {
    return fs.readFileSync(path.join(staticDir, fileName));
}

// Получение Cookie
function parseCookies(header = '') {
    const result = {};

    for (const part of header.split(';')) {
        const separator = part.indexOf('=');

        if (separator < 0) continue;

        const name = part.slice(0, separator).trim();
        const value = part.slice(separator + 1).trim();

        try {
            result[name] = decodeURIComponent(value);
        } catch {
            result[name] = value;
        }
    }

    return result;
}

// Получение пользователя из запроса
function getUserFromRequest(req) {
    const token = parseCookies(req.headers.cookie).token;

    return token ? sessions.get(token) || null : null;
}

// Отправка текста
function sendText(res, status, message) {
    res.writeHead(status, {
        'Content-Type': 'text/plain; charset=utf-8'
    });

    res.end(message);
}

// Чтение JSON из запроса
function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;

            if (body.length > 10000) {
                reject(new Error('Request body is too large'));
                req.destroy();
            }
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body || '{}'));
            } catch {
                reject(new Error('Invalid JSON'));
            }
        });

        req.on('error', reject);
    });
}

// HTTP сервер
const server = http.createServer(async (req, res) => {
    const url = new URL(
        req.url,
        `http://${req.headers.host || 'localhost'}`
    );

    const pathname = url.pathname;

    try {

        // GET запросы
        if (req.method === 'GET') {

            if (pathname === '/favicon.ico') {
                res.writeHead(204);
                return res.end();
            }

            const page = pages[pathname];

            if (!page) {
                return sendText(res, 404, 'Page not found');
            }

            if (page.protected && !getUserFromRequest(req)) {
                res.writeHead(302, {
                    Location: '/login'
                });

                return res.end();
            }

            if (
                (pathname === '/login' || pathname === '/register') &&
                getUserFromRequest(req)
            ) {
                res.writeHead(302, {
                    Location: '/'
                });

                return res.end();
            }

            res.writeHead(200, {
                'Content-Type': page.type
            });

            return res.end(readStaticFile(page.file));
        }

        // Регистрация
        if (
            req.method === 'POST' &&
            pathname === '/api/register'
        ) {
            const user = await readRequestBody(req);

            const login =
                typeof user.login === 'string'
                    ? user.login.trim()
                    : '';

            const password =
                typeof user.password === 'string'
                    ? user.password
                    : '';

            if (!/^[a-zA-Z0-9_]{3,20}$/.test(login)) {
                return sendText(
                    res,
                    400,
                    'Username must be 3-20 characters long'
                );
            }

            if (password.length < 6 || password.length > 100) {
                return sendText(
                    res,
                    400,
                    'Password must be between 6 and 100 characters'
                );
            }

            if (await db.isUserExist(login)) {
                return sendText(
                    res,
                    409,
                    'User already exists'
                );
            }

            try {
                await db.addUser({
                    login,
                    password
                });
            } catch (error) {
                if (error.code === 'SQLITE_CONSTRAINT') {
                    return sendText(
                        res,
                        409,
                        'User already exists'
                    );
                }

                throw error;
            }

            return sendText(
                res,
                201,
                'Registration successful'
            );
        }

        // Авторизация
        if (
            req.method === 'POST' &&
            pathname === '/api/login'
        ) {
            const credentials = await readRequestBody(req);

            const login =
                typeof credentials.login === 'string'
                    ? credentials.login.trim()
                    : '';

            const password =
                typeof credentials.password === 'string'
                    ? credentials.password
                    : '';

            const user = await db.getAuthToken({
                login,
                password
            });

            if (!user) {
                return sendText(
                    res,
                    401,
                    'Invalid username or password'
                );
            }

            // Создание случайного токена
            const token = crypto.randomBytes(32).toString('hex');

            sessions.set(token, user);

            res.writeHead(200, {
                'Content-Type': 'text/plain; charset=utf-8',
                'Set-Cookie':
                    `token=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800`
            });

            return res.end('Login successful');
        }

        // Выход из аккаунта
        if (
            req.method === 'POST' &&
            pathname === '/api/logout'
        ) {
            const token = parseCookies(req.headers.cookie).token;

            if (token) {
                sessions.delete(token);
            }

            res.writeHead(200, {
                'Content-Type': 'text/plain; charset=utf-8',
                'Set-Cookie':
                    'token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0'
            });

            return res.end('Logged out');
        }

        return sendText(res, 404, 'Route not found');

    } catch (error) {
        console.error('HTTP error:', error);

        const status =
            error.message === 'Invalid username or password'
                ? 401
                : 500;

        return sendText(
            res,
            status,
            status === 401
                ? 'Invalid username or password'
                : 'Internal server error'
        );
    }
});

// Socket.IO
const io = new Server(server);

// Проверка авторизации Socket.IO
io.use((socket, next) => {
    const token = parseCookies(
        socket.handshake.headers.cookie
    ).token;

    const user = token ? sessions.get(token) : null;

    if (!user) {
        return next(new Error('Unauthorized'));
    }

    socket.user = user;

    next();
});

// Подключение пользователя
io.on('connection', async socket => {
    console.log(`Connected: ${socket.user.login}`);

    try {
        const messages = await db.getMessages();

        socket.emit('all_messages', messages);

    } catch (error) {
        console.error('Could not load messages:', error);

        socket.emit(
            'chat_error',
            'Failed to load message history'
        );
    }

    // Новое сообщение
    socket.on('new_message', async (rawMessage, callback) => {
        const message =
            typeof rawMessage === 'string'
                ? rawMessage.trim()
                : '';

        if (!message || message.length > 1000) {
            if (typeof callback === 'function') {
                callback({
                    ok: false,
                    error: 'Invalid message'
                });
            }

            return;
        }

        try {
            const result = await db.addMessage(
                message,
                socket.user.user_id
            );

            io.emit('message', {
                id: result.lastID,
                username: socket.user.login,
                message: message
            });

            if (typeof callback === 'function') {
                callback({ ok: true });
            }

        } catch (error) {
            console.error('Message error:', error);

            if (typeof callback === 'function') {
                callback({
                    ok: false,
                    error: 'Failed to save message'
                });
            }
        }
    });

    // Отключение
    socket.on('disconnect', () => {
        console.log(`Disconnected: ${socket.user.login}`);
    });
});

// Запуск сервера
async function startServer() {
    try {
        await db.initDatabase();

        server.listen(PORT, '0.0.0.0', () => {
            console.log(
                `RoboChat is running: http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            'Failed to start RoboChat:',
            error
        );

        process.exit(1);
    }
}

startServer();

// Корректное завершение
process.on('SIGINT', async () => {
    console.log('\nStopping RoboChat...');

    await db.closeDatabase().catch(() => {});

    server.close(() => {
        process.exit(0);
    });
});
