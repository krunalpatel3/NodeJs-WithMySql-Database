const db = require('../Database/db');
const { TABLE, COLUMN } = require('../shared/constants');




const addNote = async (obj) => {
    const { title, description } = obj;
    
    const [[insertedId]] = await db.transaction(async (tran) => {
        return await Promise.all([
            tran(TABLE.NOTES).insert({
                [COLUMN.NOTES.TITLE]: title,
                [COLUMN.NOTES.DESCRIPTION]: description
            })
        ]);
    });
    return { id: insertedId };
};

const updateNote = async (id, obj) => {
    const [result] = await db.transaction(async (tran) => {
        return await Promise.all([
            tran(TABLE.NOTES).where({ [COLUMN.NOTES.ID]: id }).update(obj)
        ]);
    });
    return result;
}

const deleteNote = async (id) => {
    const [result] = await db.transaction(async (tran) => {
        return await Promise.all([
            tran(TABLE.NOTES).where({ [COLUMN.NOTES.ID]: id }).delete()
        ]);
    });
    return result;
}

module.exports = {
    addNote,
    updateNote,
    deleteNote
};