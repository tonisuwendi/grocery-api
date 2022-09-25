const ordersModel = require('../models/orders');

exports.getOrder = async (req, res) => {
    const userId = req.userId;
    const order = await ordersModel.getOrder(userId);
    if (!order.success) {
        return res.json({
            success: order.success,
            message: order.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data order',
        url: order.url,
    });
};

exports.getOrderByInvoice = async (req, res) => {
    const { invoice } = req.query;
    const orders = await ordersModel.getOrderByInvoice(req, invoice);
    if (!orders.success) {
        return res.json({
            success: orders.success,
            message: orders.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data order',
        ...orders.data,
    });
}

exports.getTransactionByUser = async (req, res) => {
    const { userId } = req;
    const transaction = await ordersModel.getTransactionByUser(userId);
    if (!transaction.success) {
        return res.json({
            success: transaction.success,
            message: transaction.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data transaksi',
        data: transaction.data,
    });
}

exports.getTransactionByInvoice = async (req, res) => {
    const { invoice } = req.query;
    const orders = await ordersModel.getTransactionByInvoice(req, invoice);
    if (!orders.success) {
        return res.json({
            success: orders.success,
            message: orders.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data transaksi',
        ...orders.data,
    });
}

exports.getTransactionByInvoiceV2 = async (req, res) => {
    const { invoice } = req.params;
    const orders = await ordersModel.getTransactionByInvoice(req, invoice, true);
    if (!orders.success) {
        return res.json({
            success: orders.success,
            message: orders.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data transaksi',
        ...orders.data,
    });
}

exports.getAllTransaction = async (req, res) => {
    const transaction = await ordersModel.getAllTransaction();
    if (!transaction.success) {
        return res.json({
            success: transaction.success,
            message: transaction.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data transaksi',
        data: transaction.data,
    });
}

exports.createOrder = async (req, res) => {
    const userId = req.userId;
    const order = await ordersModel.createOrder(userId);
    if (!order.success) {
        return res.json({
            success: order.success,
            message: order.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil membuat order',
        url: order.url,
    });
};

exports.createTransaction = async (req, res) => {
    const { invoice, status } = req.body;
    const created = await ordersModel.createTransaction(req, invoice, status);
    if (!created.success) {
        return res.json({
            success: created.success,
            message: created.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil membuat transaction',
    });
};
