// accessing the file of .env

require('dotenv').config();
const port = process.env.PORT;
const appName = process.env.APP_NAME;
const database = process.env.DB_NAME;
console.log("Application:", appName);
console.log("Port:", port);
console.log("Database:", database);