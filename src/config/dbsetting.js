const setting = require('./setting');

let dbsetting;

if (setting.DEVELOPMENT) {
    // LOCAL / DEVELOPMENT
    dbsetting = {
        host: 'localhost',
        user: 'root',
        password: 'root',
        database: 'grocery_api',
        connectionLimit: 10,
        waitForConnections: true,
        queueLimit: 0,
    };
} else {
    // PRODUCTION
    dbsetting = {
        host: '',
        user: '',
        password: '',
        database: '',
        connectionLimit: 10,
        waitForConnections: true,
        queueLimit: 0,
    };
}

module.exports = dbsetting;
