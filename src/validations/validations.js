const Joi = require('joi');
const { VALIDATION_MESSAGES } = require('../shared/constants');

// Joi validation schema for AddNote
const addNoteSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(1)
        .max(255)
        .required()
        .messages({
            'string.empty': VALIDATION_MESSAGES.TITLE_EMPTY,
            'string.min': VALIDATION_MESSAGES.TITLE_MIN,
            'string.max': VALIDATION_MESSAGES.TITLE_MAX,
            'any.required': VALIDATION_MESSAGES.TITLE_REQUIRED
        }),
    description: Joi.string()
        .trim()
        .max(1000)
        .optional()
        .allow('')
        .messages({
            'string.max': VALIDATION_MESSAGES.DESCRIPTION_MAX
        })
});

module.exports = {
    addNoteSchema
};