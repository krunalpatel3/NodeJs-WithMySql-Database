const { tryCatchWrapper } = require('../../middleware/tryCatchWrapper');
const { STATUS, MESSAGE } = require('../../shared/constants');
const getNotesService = require('../../services/GetNotes.service');


const getAllNotesByPagination = tryCatchWrapper(async (req, res) => {
    const pageIndex = parseInt(req.query.pageindex, 10);
    const pageSize = parseInt(req.query.pagesize, 10);

    if (!Number.isInteger(pageIndex) || pageIndex < 1 || !Number.isInteger(pageSize) || pageSize < 1) {
        return res.error('Invalid pagination parameters. Use ?pageindex=1&pagesize=10', [], 400);
    }

    const result = await getNotesService.getAllNotesByPagination(pageIndex, pageSize);
    if (result?.status === STATUS.SUCCESS)
        return res.success(STATUS.SUCCESS, result?.message, result?.data);
    return res.error(MESSAGE.FAILED, result?.message, 500);
});


module.exports = {
    getAllNotesByPagination
};
