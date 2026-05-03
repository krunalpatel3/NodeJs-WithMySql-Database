const { TABLE, COLUMN } = require('../../shared/constants');

exports.up = function(knex) {
  return knex.schema.createTable(TABLE.NOTES, (table) => {
    table.increments(COLUMN.NOTES.ID).primary();
    table.string(COLUMN.NOTES.TITLE).notNullable();
    table.text(COLUMN.NOTES.DESCRIPTION).nullable();
    table.timestamp(COLUMN.NOTES.CREATED_AT).defaultTo(knex.fn.now());
    table.timestamp(COLUMN.NOTES.UPDATED_AT).defaultTo(knex.fn.now());
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists(TABLE.NOTES);
};
