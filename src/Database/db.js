
// initializes database connection using knex and the configuration from knexfile.js
const knex = require('knex');
const config = require('./knexfile');
const db = knex(config);

// Log SQL queries
db.on('query', (queryData) => {
  console.log(`SQL: ${queryData.sql}`);
  console.log(`Bindings: ${queryData.bindings}`);
});

// Log successful execution
db.on('query-response', (response, obj) => {
  console.log(`Executed: ${obj.sql}`);
});

// Log errors
db.on('query-error', (error, obj) => {
  console.error(`Error: ${error}`);
  console.error(`Query: ${obj.sql}`);
});

module.exports = db;

// import mysql from 'mysql2';
// import dotenv from 'dotenv';
// dotenv.config();


// function connectDatabase() {
//     // Create a connection to the MySQL database
//     const connection = mysql.createConnection({
//         host: process.env.DB_HOST,
//         user: process.env.DB_USER,
//         password: process.env.DB_PASSWORD,
//         database: process.env.DB_NAME
//     });

//     // Connect to the database
//     connection.connect((err) => {
//         if (err) {
//             console.error('Error connecting to the database:', err);
//             return;
//         }
//         console.log('Connected to the database');
//     });
// }


// export default connectDatabase;

