const { STATUS, MESSAGE } = require('../shared/constants');
const operastionRepo = require('../repositories/operationRepo');
const MESSAGES = require('../shared/messages');

const addNote = async (obj) => {
    const result = await operastionRepo.addNote(obj);
    if (result?.id > 0){
        return { status: STATUS.SUCCESS, message : MESSAGES.NotesAddedMessage , data: result.id };
    }else {
        return { status: STATUS.ERROR, message : MESSAGES.FailedToAddNoteMessage , 
            data: null };
    }
}

const updateNote = async (id, obj) => {
    const result = await operastionRepo.updateNote(id, obj);        

    if (result > 0)
        return { status: STATUS.SUCCESS, message : MESSAGES.NotesUpdateMessage, data: result.toString() };
    return { status: STATUS.ERROR, message : MESSAGES.FailedToUpdateNoteMessage, data: null };
}

const deleteNote = async (id) => {
    const result = await operastionRepo.deleteNote(id);
    if (result > 0)
        return { status: STATUS.SUCCESS, message : MESSAGES.NotesDeleteMessage, data: result.toString() };
    return { status: STATUS.ERROR, message : MESSAGES.FailedToDeleteNoteMessage, data: null };
}

module.exports = {
    addNote,
    updateNote,
    deleteNote
};