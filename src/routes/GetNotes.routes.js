const express = require('express');
const getNotesController = require('../controllers/GetNotes/GetNotes.controller');

const router = express.Router();

router.get('/GetAllNotes', getNotesController.getAllNotesByPagination);

module.exports = router;