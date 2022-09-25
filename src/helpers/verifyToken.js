const jwt = require('jsonwebtoken');
const query = require('../config/connection');
const { JWT_TOKEN } = require('../config/secret');

const resUnauthorized = {
    success: false,
    is_authorized: false,
};

const verifyToken = (req, res, next, isAdmin = false) => {
    const authHeader = req.headers.token;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.json({
            ...resUnauthorized,
            message: 'Token tidak ditemukan',
        });
    }

    jwt.verify(token, JWT_TOKEN, async (error, token) => {
        if (error) {
            return res.json({
                ...resUnauthorized,
                message: 'Token salah',
            });
        }

        const user = await query(`SELECT * FROM ${isAdmin ? 'admin' : 'members'} WHERE id = ?`, [token]);

        if (user.length > 0) {
            req.userId = user[0][0].id;
            next();
        } else {
            return res.json({
                ...resUnauthorized,
                message: 'User tidak ditemukan',
            });
        }
    });
};

module.exports = {
    verifyToken,
    verifyTokenAdmin: (req, res, next) => verifyToken(req, res, next, true),
}