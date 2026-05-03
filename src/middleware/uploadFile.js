const multer = require('multer');

module.exports = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 }, //10MB
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype.includes('spreadsheet') ||
            file.mimetype.includes('excel')
        ) {
            cb(null, true);
        } else {
            cb(new Error('Only Excel files allowed'));
        }
    }
});