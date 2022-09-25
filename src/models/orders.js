const query = require('../config/connection');
const { ADMIN_URL } = require('../config/setting');
const userModel = require('./user');
const productModel = require('./products');

exports.getOrder = async (userId) => {
    try {
        const [rows] = await query(`SELECT * FROM orders WHERE id_member = '${userId}' ORDER BY id DESC`);
        return {
            success: true,
            url: rows[0] ? `${ADMIN_URL}pay.html?invoice=${rows[0].invoice}` : '',
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getOrderByInvoice = async (req, invoice) => {
    try {
        const [rows] = await query(`SELECT * FROM orders WHERE invoice = '${invoice}' ORDER BY id DESC`);
        if (rows.length <= 0) {
            return {
                success: false,
                message: `Data order dengan invoice ${invoice} tidak ditemukan`,
            }
        }
        const member = await userModel.getUserInfo(req, rows[0].id_member);
        const cart = await productModel.getCartByUser(rows[0].id_member);
        let totalPayment = 0;
        const formattedCart = cart.data.map(product => {
            const newPrice = product.original_price - product.member_price;
            totalPayment += newPrice * product.quantity;
            return {
                image: `http://${req.headers.host}/public/${product.image}`,
                product_name: product.product_name,
                quantity: product.quantity,
                price: newPrice,
                total: newPrice * product.quantity,
            }
        });
        return {
            success: true,
            data: {
                member: member.data,
                cart: formattedCart,
                total_payment: totalPayment,
                date_order: rows[0].date_order,
            }
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getAllTransaction = async () => {
    try {
        const [rows] = await query('SELECT transaction.invoice AS invoice, members.name AS buyer, transaction.status AS status, transaction.total_bayar AS total_bayar, transaction.date_order AS date FROM transaction JOIN members ON transaction.id_member=members.id ORDER BY transaction.id DESC');
        return {
            success: true,
            data: rows,
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getTransactionByUser = async (userId) => {
    try {
        const [rows] = await query(`SELECT * FROM transaction WHERE id_member = '${userId}' ORDER BY id DESC`);
        return {
            success: true,
            data: rows.map(data => ({
                status: data.status,
                date: data.date_order,
                invoice: data.invoice,
                total_bayar: data.total_bayar,
            })),
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getTransactionByInvoice = async (req, invoice, isAdmin = false) => {
    try {
        const [rows] = await query(`SELECT * FROM transaction WHERE invoice = '${invoice}' ORDER BY id DESC`);
        if (rows.length <= 0) {
            return {
                success: false,
                message: `Data transaksi dengan invoice ${invoice} tidak ditemukan`,
            }
        }
        const member = await userModel.getUserInfo(req, rows[0].id_member);
        const cart = JSON.parse(rows[0].products);
        const formattedCart = cart.map(product => ({
            image: product.image,
            product_name: product.product_name,
            quantity: product.quantity,
            price: product.price,
            total: product.total,
        }));
        let data = null;
        if (isAdmin) {
            data = {
                status: rows[0].status,
                invoice,
                date: rows[0].date_order,
                total_payment: rows[0].total_bayar,
                products: formattedCart,
            }
        } else {
            data = {
                member: member.data,
                cart: formattedCart,
                total_payment: rows[0].total_bayar,
                status: rows[0].status,
            }
        }
        return {
            success: true,
            data,
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.createOrder = async (userId) => {
    try {
        const invoice = new Date().getTime().toString();
        const data = [
            userId, invoice,
        ];
        await query('INSERT INTO orders (id_member, invoice) VALUES (?, ?)', data);
        return {
            success: true,
            url: `${ADMIN_URL}pay.html?invoice=${invoice}`,
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.createTransaction = async (req, invoice, status) => {
    try {
        const order = await this.getOrderByInvoice(req, invoice);
        if (!order.success) return order;
        const { data: orderData } = order;
        const data = [
            orderData.member.id,
            invoice,
            JSON.stringify(orderData.cart),
            orderData.total_payment,
            status,
            orderData.date_order,
        ];
        await query('INSERT INTO transaction (id_member, invoice, products, total_bayar, status, date_order) VALUES (?, ?, ?, ?, ?, ?)', data);
        await query(`DELETE FROM orders WHERE invoice = '${invoice}'`);
        await query(`DELETE FROM cart WHERE id_member = '${orderData.member.id}'`);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};
