const mysql = require('mysql2/promise');
const dbsetting = require('./dbsetting');

let connection = undefined;

const conn = async (sql, params) => {
    if (connection) {
        const results = await connection.execute(sql, params);
        return results;
    };
    connection = mysql.createPool(dbsetting);
    const results = await connection.execute(sql, params);
    return results;
};

module.exports = conn;
