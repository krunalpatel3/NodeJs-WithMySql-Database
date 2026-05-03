const { tryCatchWrapper } = require('../../middleware/tryCatchWrapper');
const { STATUS, MESSAGE } = require('../../shared/constants');
const MESSAGES = require('../../shared/messages');
const operationService = require('../../services/operation.service');
const { addNoteSchema } = require('../../validations/validations');



const addNote = tryCatchWrapper(async (req, res) => {
    // Validate request body with Joi
    const { error, value } = addNoteSchema.validate(req.body, { abortEarly: false });

    if (error) {
        const errorMessage = error.details.map(detail => detail.message).join(', ');
        return res.error(errorMessage, null, 400);
    }

    const result = await operationService.addNote(value);
    if (result?.status === STATUS.SUCCESS)
        return res.success(STATUS.SUCCESS, result.message, result?.data);
    return res.error(MESSAGE.FAILED, result.message, 500);
});

const updateNote = tryCatchWrapper(async (req, res) => {
    const { id } = req.query;
    const result = await operationService.updateNote(id, req.body);
    if (result?.status === STATUS.SUCCESS)
        return res.success(STATUS.SUCCESS, result.message, result?.data);
    return res.error(MESSAGE.FAILED, result.message, 500);
});

const deleteNote = tryCatchWrapper(async (req, res) => {
    const { id } = req.query;
    const result = await operationService.deleteNote(id);
    if (result?.status === STATUS.SUCCESS)
        return res.success(STATUS.SUCCESS, result.message, result?.data);
    return res.error(MESSAGE.FAILED, result.message, 500);
});

module.exports = {
    addNote,
    updateNote,
    deleteNote
};