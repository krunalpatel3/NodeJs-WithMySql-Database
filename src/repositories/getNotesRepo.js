const db = require('../Database/db');
const { TABLE } = require('../shared/constants');

const getAllNotesByPagination = async (pageIndex, pageSize) => {
    const offset = (pageIndex - 1) * pageSize;
    const result = await db(TABLE.NOTES)
        .limit(Number(pageSize))
        .offset(Number(offset));
    return result;
};

module.exports = {
    getAllNotesByPagination
};