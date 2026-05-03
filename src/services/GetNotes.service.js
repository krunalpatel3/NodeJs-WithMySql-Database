const { STATUS, MESSAGE } = require('../shared/constants');
const getNotesRepo = require('../repositories/getNotesRepo');
const MESSAGES = require('../shared/messages');

const getAllNotesByPagination = async (pageIndex, pageSize) => {
    const result = await getNotesRepo.getAllNotesByPagination(pageIndex, pageSize);
    if (result?.length === 0)
        return { status: STATUS.ERROR, message: MESSAGES.FailedToFetchNotesMessage, data: [] };
    return { status: STATUS.SUCCESS, message: MESSAGES.NotesFetchedMessage, data: result };
};


module.exports = {
    getAllNotesByPagination
};