const DEVELOPMENT = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';
const ADMIN_URL = DEVELOPMENT ? 'http://127.0.0.1:8080/' : 'https://admin/grocery.com/';

module.exports = {
    DEVELOPMENT,
    ADMIN_URL,
};
