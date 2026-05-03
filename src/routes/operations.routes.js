const express = require('express');
const getOperationsController = require('../controllers/Operations/Operations.controller');

const router = express.Router();

router.post('/AddNote', getOperationsController.addNote);
router.patch('/UpdateNote', getOperationsController.updateNote);
router.delete('/DeleteNote', getOperationsController.deleteNote);

module.exports = router;