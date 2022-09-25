const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const query = require('../config/connection');
const secret = require('../config/secret');

exports.checkExistEmail = async (email, isAdmin = false) => {
    try {
        const [rows] = await query(`SELECT * FROM ${isAdmin ? 'admin' : 'members'} WHERE email = ?`, [email.trim()]);
        if (rows.length > 0) {
            return {
                success: false,
                message: 'Email sudah ada, gunakan email lain',
            };
        }
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        };
    }
};

exports.registration = async (name, email, password) => {
    try {
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password.trim(), salt);

        const data = [
            name.trim(), email.trim(), '', passwordHash, '',
        ];
        await query('INSERT INTO members (name, email, phone_number, password, address) VALUES (?, ?, ?, ?, ?)', data);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.insertAdmin = async (name, email, password) => {
    try {
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password.trim(), salt);

        const data = [
            name.trim(), email.trim(), passwordHash,
        ];
        await query('INSERT INTO admin (name, email, password) VALUES (?, ?, ?)', data);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
}

exports.login = async (email, password, isAdmin = false) => {
    try {
        const [rows] = await query(`SELECT * FROM ${isAdmin ? 'admin' : 'members'} WHERE email = ?`, [email.trim()]);
        const comparedPassword = await bcrypt.compare(password.trim(), rows[0] ? rows[0].password : "");
        if (rows.length && comparedPassword) {
            const token = jwt.sign(rows[0].id, secret.JWT_TOKEN);
            return {
                success: true,
                token,
            };
        }
        return {
            success: false,
            message: 'Email atau password salah',
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};
