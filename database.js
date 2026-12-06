// // const fs = require("fs");

// // // Шлях до файлу, у якому буде наша база даних
// // const dbFile = "./chat.db";
// // const exists = fs.existsSync(dbFile);
// // const sqlite3 = require("sqlite3").verbose();
// // const dbWrapper = require("sqlite");
// // let db;

// // dbWrapper
// //     .open({
// //         filename: dbFile,
// //         driver: sqlite3.Database
// //     })
// //     .then(async dBase => {
// //     db = dBase; // Записуємо об'єкт бази у змінну.
// //     try { // Використовуємо try-catch y разi якщо виникнуть помилки
// //         if (!exists) { // Перевіряємо чи існує уже файл бази даних
// //             // Якщо не існує, то створюємо таблиці
// //             await db.run(
// //                 `CREATE TABLE user(
// //                     user_id INTEGER PRIMARY KEY AUTOINCREMENT,
// //                     login TEXT, // У SQLite для тексту використовуємо тип ТЕХТ
// //                     password TEXT
// //                 );`
// //             );

// //             await db.run(
// //                 `INSERT INTO user (login, password) VALUES
// //                 ('admin', 'admin'),
// //                 ('JavaScript', 'banana'),
// //                 ('user1', 'password1')`
// //             );

// //             await db.run(
// //                 `CREATE TABLE message(
// //                     msg_id INTEGER PRIMARY KEY AUTOINCREMENT,
// //                     content TEXT,
// //                     autor INTEGER,
// //                     FOREIGN KEY(autor) REFERENCES user(user_id)
// //                 )`
// //             );
// //         } else {
// //             console.log(await db.all("SELECT * from user"));
// //         }
// //     } catch (dbError) {
// //         console.error(dbError);
// //     }
// // });

// //     module.exports = {
// //             getMessages: async () => {
// //                 try {
// //                     return await db.all(
// //                         `SELECT msg_id, content, login, user_id from message
// //                         JOIN user ON message. autor = user.user_id`
// //                     );
// //                 } catch (dbError) {
// //                     console.error(dbError);
// //                 }
// //             },
// //             addMessage: async (msg, userId) => {
// //                 await db.run(
// //                     `INSERT INTO message (content, autor) VALUES (?, ?)`,
// //                     [msg, userId]
// //                 );
// //             }
// //     };


// // const fs = require("fs");

// // // Шлях до файлу, у якому буде наша база даних
// // const dbFile = "./chat.db";
// // const exists = fs.existsSync(dbFile);
// // const sqlite3 = require("sqlite3").verbose();
// // const dbWrapper = require("sqlite");
// // let db;

// // dbWrapper
// //   .open({
// //     filename: dbFile,
// //     driver: sqlite3.Database
// //   })
// //   .then(async dBase => {
// //     db = dBase;

// //     // Використвуємо try-catch у разі якщо виникнуть помилки
// //     try {
// //       // Перевіряємо чи існує уже файл бази даних
// //       if (!exists) {
// //         // Якщо не існує то створюємо таблиці
// //         await db.run(
// //             `CREATE TABLE user(
// //                 user_id INTEGER PRIMARY KEY AUTOINCREMENT,
// //                 login TEXT,
// //                 password TEXT
// //             );`
// //         );

// //         await db.run(
// //           `INSERT INTO user (login, password) VALUES 
// //           ('admin', 'admin'), 
// //           ('JavaScript', 'banana'), 
// //           ('user1', 'password1');`
// //         );

// //         await db.run(
// //             `CREATE TABLE message(
// //                 msg_id INTEGER PRIMARY KEY AUTOINCREMENT,
// //                 content TEXT,
// //                 autor INTEGER,
// //                 FOREIGN KEY(autor) REFERENCES user(user_id)
// //             );`
// //         );s
// //       } else {
// //         console.log(await db.all("SELECT * from user"));
// //       }
// //     } catch (dbError) {
// //       console.error(dbError);
// //     }
// //   });


// // module.exports = {
// //   getMessages: async () => {
// //     try {
// //       return await db.all(
// //         `SELECT msg_id, content, login, user_id from message
// //          JOIN user ON message.autor = user.user_id`
// //         );
// //     } catch (dbError) {
// //       console.error(dbError);
// //     }
// //   },
// //   addMessage: async (msg, userId) => {
// //     await db.run(
// //       `INSERT INTO message (content, autor) VALUES (?, ?)`,
// //       [msg, userId]
// //     );
// //   },
// //   isUserExist: async (login) => {
// //     const candidate = await db.all(`SELECT * FROM user WHERE login = ?`, [login]);
// //     return !! candidate.length;
// //   },
// //   addUser: async (user) => {
// //     await db.run(
// //       `INSERT INTO user (login, password) VALUES (?, ?)`,
// //       [user.login, user.password]
// //     );
// //   },
// //   getAuthToken: async (user) => {
// //     const candidate = await db.all(`SELECT * FROM user WHERE login = ?`, [user.login]);
// //     if(!candidate.length) {
// //       throw 'Wrong login';
// //     }
// //     if(candidate[0].password !== user.password) {
// //       throw 'Wrong password';
// //     }
// //     return candidate[0].user_id + '.' + candidate[0]. login + crypto.randomBytes(20).toString('hex');
// //   }
// // };


// const fs = require('fs');
// const sqlite3 = require('sqlite3').verbose();
// const dbWrapper = require('sqlite');

// const dbFile = './chat.db';

// let db;

// // Подключение и создание базы данных
// async function initDatabase() {
//     db = await dbWrapper.open({
//         filename: dbFile,
//         driver: sqlite3.Database
//     });

//     await db.exec('PRAGMA foreign_keys = ON');

//     await db.exec(`
//         CREATE TABLE IF NOT EXISTS user (
//             user_id INTEGER PRIMARY KEY AUTOINCREMENT,
//             login TEXT UNIQUE NOT NULL,
//             password TEXT NOT NULL
//             salt TEXT
//         );

//         CREATE TABLE IF NOT EXISTS message (
//             msg_id INTEGER PRIMARY KEY AUTOINCREMENT,
//             content TEXT NOT NULL,
//             autor INTEGER NOT NULL,
//             FOREIGN KEY (autor) REFERENCES user(user_id)
//         );
//     `);

//     console.log('Database connected');
// }

// // Получение сообщений
// async function getMessages() {
//     return await db.all(`
//         SELECT
//             message.msg_id,
//             message.content,
//             user.login,
//             user.user_id
//         FROM message
//         JOIN user ON message.autor = user.user_id
//         ORDER BY message.msg_id ASC
//     `);
// }

// // Добавление сообщения
// async function addMessage(msg, userId) {
//     return await db.run(
//         'INSERT INTO message (content, autor) VALUES (?, ?)',
//         [msg, userId]
//     );
// }

// // Проверка пользователя
// async function isUserExist(login) {
//     const candidate = await db.get(
//         'SELECT user_id FROM user WHERE login = ?',
//         [login]
//     );

//     return !!candidate;
// }

// // Добавление пользователя
// async function addUser(user) {
//     const salt = crypto.randomBytes(16).toString('hex');
//     // Hashing user's salt and password with 1000 iterations,
//     const password = crypto.pbkdf2Sync(user.password, salt, 1000, 64, 'sha512').toString('hex' );
//     await db.run(
//         `INSERT INTO user (login, password, salt) VALUES (?, ?, ?)`,
//         [user.login, password, salt]
//     );
//     // return await db.run(
//     //     'INSERT INTO user (login, password) VALUES (?, ?)',
//     //     [user.login, user.password]
//     // );
// },

// async function getAuthToken(user) {
//     const candidate = await db.get(
//         'SELECT * FROM user WHERE login = ?',
//         [user.login]
//     );

//     if (!candidate || candidate.password !== user.password) {
//         throw new Error('Wrong login or password');
//     }
//     // Такий тип оголошення змінних називається декомпозиція
//     const {user_id, login, password, salt} = candidate[0];
//     const hash = crypto.pbkdf2Sync(user.password, salt, 1000, 64, 'sha512').toString('hex' );
//     if(password !== hash) {
//         throw 'Wrong password';
//     }
//     return user_id + '.' + login + '.' + crypto.randomBytes(20).toString('hex');
// }


// module.exports = {
//     initDatabase,
//     getMessages,
//     addMessage,
//     isUserExist,
//     addUser,
//     getAuthToken
// };


const path = require('path');
const crypto = require('crypto');
const sqlite3 = require('sqlite3').verbose();
const dbWrapper = require('sqlite');

const dbFile = path.join(__dirname, 'chat.db');

let db;

// Создание и подключение базы данных
async function initDatabase() {
    db = await dbWrapper.open({
        filename: dbFile,
        driver: sqlite3.Database
    });

    await db.exec('PRAGMA foreign_keys = ON');

    // Создание таблиц
    await db.exec(`
        CREATE TABLE IF NOT EXISTS user (
            user_id INTEGER PRIMARY KEY AUTOINCREMENT,
            login TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            salt TEXT
        );

        CREATE TABLE IF NOT EXISTS message (
            msg_id INTEGER PRIMARY KEY AUTOINCREMENT,
            content TEXT NOT NULL,
            autor INTEGER NOT NULL,
            FOREIGN KEY (autor) REFERENCES user(user_id)
        );
    `);

    // Проверка существования столбца salt
    const columns = await db.all('PRAGMA table_info(user)');

    const hasSalt = columns.some(column => column.name === 'salt');

    if (!hasSalt) {
        await db.exec('ALTER TABLE user ADD COLUMN salt TEXT');
    }

    // Обновление старых паролей, если они ещё не хешированы
    const oldUsers = await db.all(
        'SELECT user_id, password FROM user WHERE salt IS NULL'
    );

    for (const user of oldUsers) {
        const salt = crypto.randomBytes(16).toString('hex');

        const hash = crypto.pbkdf2Sync(
            user.password,
            salt,
            100000,
            64,
            'sha512'
        ).toString('hex');

        await db.run(
            'UPDATE user SET password = ?, salt = ? WHERE user_id = ?',
            [hash, salt, user.user_id]
        );
    }

    console.log('Database connected successfully');
}

// Получение всех сообщений
async function getMessages() {
    return await db.all(`
        SELECT
            message.msg_id,
            message.content,
            user.login,
            user.user_id
        FROM message
        JOIN user ON message.autor = user.user_id
        ORDER BY message.msg_id ASC
    `);
}

// Добавление сообщения
async function addMessage(msg, userId) {
    return await db.run(
        `INSERT INTO message (content, autor)
         VALUES (?, ?)`,
        [msg, userId]
    );
}

// Проверка существования пользователя
async function isUserExist(login) {
    const candidate = await db.get(
        'SELECT user_id FROM user WHERE login = ?',
        [login]
    );

    return !!candidate;
}

// Регистрация пользователя
async function addUser(user) {
    const salt = crypto.randomBytes(16).toString('hex');

    const passwordHash = crypto.pbkdf2Sync(
        user.password,
        salt,
        100000,
        64,
        'sha512'
    ).toString('hex');

    return await db.run(
        `INSERT INTO user (login, password, salt)
         VALUES (?, ?, ?)`,
        [user.login, passwordHash, salt]
    );
}

// Авторизация пользователя
async function getAuthToken(user) {
    const candidate = await db.get(
        'SELECT * FROM user WHERE login = ?',
        [user.login]
    );

    if (!candidate) {
        throw new Error('Invalid username or password');
    }

    const hash = crypto.pbkdf2Sync(
        user.password,
        candidate.salt,
        100000,
        64,
        'sha512'
    ).toString('hex');

    const passwordBuffer = Buffer.from(candidate.password, 'hex');
    const hashBuffer = Buffer.from(hash, 'hex');

    if (
        passwordBuffer.length !== hashBuffer.length ||
        !crypto.timingSafeEqual(passwordBuffer, hashBuffer)
    ) {
        throw new Error('Invalid username or password');
    }

    // Возвращаем объект пользователя для server.js
    return {
        user_id: candidate.user_id,
        login: candidate.login
    };
}

// Закрытие базы данных
async function closeDatabase() {
    if (db) {
        await db.close();
        db = null;
    }
}

// Экспорт функций
module.exports = {
    initDatabase,
    getMessages,
    addMessage,
    isUserExist,
    addUser,
    getAuthToken,
    closeDatabase
};
