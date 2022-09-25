const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: path.join(__dirname + '../../../public/'),
    filename: (req, file, cb) => {
        cb(
            null,
            String(Math.floor(Math.random() * 999*999)) +
            Date.now() +
            path.extname(file.originalname)
        );
    },
});

const uploadImage = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const filetypes = /jpeg|jpg|png/
        const mimetype = filetypes.test(file.mimetype);
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

        if (mimetype && extname) {
            return cb(null, true);
        }
        cb('error-format');
    },
    limits: { fileSize: 2000000 },
}).single('img');

module.exports = uploadImage;
