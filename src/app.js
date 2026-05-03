const express = require('express');
const dotenv = require('dotenv');
const appRouter = require('./shared/app.routes');
const responseFormatter = require("./middleware/responseFormatter");
const { notFound, logRequest } = require("./middleware/notFound");
const { handleError } = require("./middleware/handleError");


dotenv.config();

const app = express() // Create an instance server 
app.use(express.json()) // Middleware to parse JSON request bodies

app.use(responseFormatter); // Middleware to format response

// appRouter contains all the routes of the application, 
// it is imported from shared/app.routes.js
app.use("/api", appRouter);
app.get('/health', (req, res) => res.json({ ok: true, ip: req.ip }));

// Error Handling Middlewares
app.use(notFound);
app.use(logRequest);
app.use(handleError);


app.listen(process.env.SERVER_PORT || 3000, () => {
    console.log('Server is running on port 3000');
});

module.exports = app;
