const userModels = require('../models/user');

exports.getAllMember = async (req, res) => {
    const users = await userModels.getAllMembers(req);
    if (!users.success) {
        return res.json({
            success: users.success,
            message: users.message,
        });
    }

    return res.json({
        success: true,
        message: users.message,
        data: users.data,
    });
};

exports.userInfoAdmin = async (req, res) => {
    const { userId } = req;

    const user = await userModels.getUserInfo(req, userId, true);
    if (!user.success) {
        return res.json({
            success: user.success,
            message: user.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil get admin info',
        data: user.data,
    });
};

exports.userInfoMembers = async (req, res) => {
    const { userId } = req;

    const user = await userModels.getUserInfo(req, userId);
    if (!user.success) {
        return res.json({
            success: user.success,
            message: user.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil get member info',
        data: user.data,
    });
};

exports.updateProfileMember = async (req, res) => {
    const { photo_profile: photoProfile, name, phone_number: phoneNumber, address } = req.body;
    const columnInvalid = !photoProfile || !name || !phoneNumber || !address || photoProfile.trim() === '' || name.trim() === '' || phoneNumber.trim() === '' || address.trim() === '';
    if (columnInvalid) {
        return res.json({
            success: false,
            message: 'Semua kolom harus diisi',
        });
    }

    const userId = req.userId;
    const updated = await userModels.updateProfileMember(userId, name, phoneNumber, address, photoProfile);
    if (!updated.success) {
        return res.json({
            success: updated.success,
            message: updated.message,
        });
    }

    const newMember = await userModels.getUserInfo(req, userId);

    return res.json({
        success: true,
        message: 'Berhasil update profil member',
        data: newMember.data,
    });
};
