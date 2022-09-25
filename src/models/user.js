const query = require('../config/connection');

exports.getAllMembers = async (req) => {
    try {
        const [rows] = await query(`SELECT * FROM members ORDER BY id DESC`);
        return {
            success: true,
            message: 'Berhasil mengambil data member',
            data: rows.map(item => ({
                id: item.id,
                name: item.name,
                email: item.email,
                phone_number: item.phone_number,
                address: item.address,
                register_date: item.created_at,
                photo_profile: item.photo_profile === 'default.png' ? `http://${req.headers.host}/public/default.png` : item.photo_profile,
            })),
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getUserInfo = async (req, userId, isAdmin = false) => {
    try {
        const [rows] = await query(`SELECT * FROM ${isAdmin ? 'admin' : 'members'} WHERE id = ${userId}`);
        const user = rows[0];
        let data = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone_number: user.phone_number,
        };
        if (!isAdmin) {
            data = {
                ...data,
                address: user.address,
                photo_profile: user.photo_profile === 'default.png' ? `http://${req.headers.host}/public/default.png` : user.photo_profile,
            }
        }
        return {
            success: true,
            data,
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.updateProfileMember = async (userId, name, phone, address, photo) => {
    try {
        await query(`UPDATE members SET name = '${name}', phone_number = '${phone}', address = '${address}', photo_profile = '${photo}' WHERE id = '${userId}'`);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};
