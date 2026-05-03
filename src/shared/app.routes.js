const express = require('express');
const router = express.Router();
const getNotes = require('../routes/GetNotes.routes');
const operationRoutes = require('../routes/operations.routes');


router.use('/GetNotes', getNotes);
router.use('/Operations', operationRoutes);


module.exports = router;