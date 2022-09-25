const authModels = require('../models/auth');
const { validateEmail } = require('../helpers/function');

exports.register = async (req, res) => {
    const { name, email, password, terms, type } = req.body;
    const isAdmin = type === 'admin';

    const columnInvalid = !name || !email || !password ||
        name.trim() === '' || email.trim() === '' || password.trim() === '';

    if (columnInvalid) {
        return res.json({
            success: false,
            message: 'Semua kolom harus diisi',
        });
    }

    if (!terms || terms !== 1) {
        return res.json({
            success: false,
            message: 'Kamu harus mencentang ketentuan dan kebijakan privasi kami'
        });
    }

    if (!validateEmail(email.trim())) {
        return res.json({
            success: false,
            message: 'Email tidak valid',
        });
    }

    const emailChecker = await authModels.checkExistEmail(email, isAdmin);
    if (!emailChecker.success) {
        return res.json({
            success: emailChecker.success,
            message: emailChecker.message,
        });
    }

    const insertDataType = isAdmin ? authModels.insertAdmin : authModels.registration;
    const insertMember = await insertDataType(name, email, password, isAdmin);
    if (!insertMember.success) {
        return res.json({
            success: insertMember.success,
            message: insertMember.message,
        });
    }

    return res.json({
        success: true,
        message: `Registrasi ${type === 'admin' ? 'admin' : 'member'} berhasil dilakukan`,
    });
};

exports.login = async (req, res) => {
    const { email, password, type } = req.body;

    if (!email || !password || email.trim() === '' || password.trim() === '') {
        return res.json({
            success: false,
            message: 'Semua kolom harus diisi',
        });
    }

    const loginModel = await authModels.login(email, password, type === 'admin');
    if (!loginModel.success) {
        return res.json({
            success: loginModel.success,
            message: loginModel.message,
        });
    }

    return res.json({
        success: true,
        message: `Berhasil login ${type === 'admin' ? 'admin' : 'member'}`,
        token: loginModel.token,
    });
};
