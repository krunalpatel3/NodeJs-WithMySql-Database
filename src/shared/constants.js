module.exports = {
  STATUS: {
    SUCCESS: 1,
    ERROR: -1,
    EXISTS: 2
  },

  MESSAGE: {
    SUCCESS: "Success",
    FAILED: "Failed",
    NO_DATA: "No data found",
    INSERT: "Saved successfully",
    UPDATE: "Updated successfully",
    DELETE: "Deleted successfully",
    EXISTS: "Already exists",
    INVALID: "Invalid Object",
    UPLOAD: "Uploaded successfully",
    LOGIN: "Logged in successfully !!!"
  },

  PARENT_TYPE: {
    CLIENT: 1,
    LEAD: 2
  },

  TABLE: {
    NOTES: 'Notes'
  },

  COLUMN: {
    NOTES: {
      ID: 'id',
      TITLE: 'title',
      DESCRIPTION: 'description',
      CREATED_AT: 'created_at',
      UPDATED_AT: 'updated_at'
    }

    
  },

  VALIDATION_MESSAGES: {
    TITLE_EMPTY: 'Title cannot be empty',
    TITLE_MIN: 'Title must be at least 1 character long',
    TITLE_MAX: 'Title cannot exceed 255 characters',
    TITLE_REQUIRED: 'Title is required',
    DESCRIPTION_MAX: 'Description cannot exceed 1000 characters'
  }
};