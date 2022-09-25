const fs = require('fs');
const query = require('../config/connection');

exports.getAllProducts = async () => {
    try {
        const [rows] = await query('SELECT * FROM products ORDER BY id DESC');
        return {
            success: true,
            data: rows,
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getFeatured = async (limit) => {
    try {
        const [rows] = await query(`SELECT * FROM products WHERE featured = 1 ORDER BY rand() LIMIT ${limit || 10}`);
        return {
            success: true,
            data: rows,
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getPromo = async (limit, orderby) => {
    try {
        const [rows] = await query(`SELECT * FROM products WHERE member_price != 0 ORDER BY ${orderby === 'random' ? 'rand()' : 'id DESC'} LIMIT ${limit || 10}`);
        return {
            success: true,
            data: rows,
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getProductById = async (id) => {
    try {
        const [rows] = await query(`SELECT * FROM products WHERE id = '${id}'`);
        if (rows.length <= 0) {
            return {
                success: false,
                message: `Produk dengan ID ${id} tidak ditemukan`,
            }
        }
        return {
            success: true,
            data: rows[0],
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.insertProduct = async (data) => {
    try {
        await query('INSERT INTO products (product_name, unit, original_price, member_price, discount_price, image, description, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', data);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.updateFeatured = async (id, value) => {
    try {
        await query(`UPDATE products SET featured = '${value}' WHERE id = ${id}`);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.deleteProductById = async (id) => {
    try {
        const [rows] = await query(`SELECT * FROM products WHERE id = '${id}'`);
        if (rows.length <= 0) {
            return {
                success: false,
                message: `Produk dengan ID ${id} tidak ditemukan`,
            }
        }
        fs.unlink(`./public/${rows[0]['image']}`, (err) => {
            if (err) console.log(err);
        });
        await query(`DELETE FROM products WHERE id = ${id}`);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getCartByUser = async (idMember) => {
    try {
        const [rows] = await query(`SELECT cart.id AS id, cart.id_product AS product_id, products.product_name AS product_name, products.original_price AS original_price, products.member_price AS member_price, products.discount_price AS discount_price, products.image AS image, cart.qty AS quantity FROM cart JOIN products ON cart.id_product=products.id WHERE cart.id_member = '${idMember}' ORDER BY cart.id DESC`);
        return {
            success: true,
            data: rows,
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

const getActivateProduct = async (idMember, idProduct) => {
    try {
        const [rows] = await query(`SELECT * FROM cart WHERE id_member = '${idMember}' AND id_product = '${idProduct}'`);
        return {
            success: true,
            data: rows[0],
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.activateProduct = async (productId, userId, qty) => {
    const cart = await getActivateProduct(userId, productId);
    if (!cart.success) {
        return {
            success: cart.success,
            message: cart.message,
        }
    }
    
    try {
        if (qty === 0) {
            await query(`DELETE FROM cart WHERE id_member = '${userId}' AND id_product = '${productId}'`)
            return { success: true };
        }
        if (cart.data) {
            await query(`UPDATE cart SET qty = ${qty ? qty : 'qty + 1'} WHERE id_member = '${userId}' AND id_product = '${productId}'`);
            return { success: true };
        } else {
            const data = [
                userId, productId, qty ? qty : 1,
            ];
            await query('INSERT INTO cart (id_member, id_product, qty) VALUES (?, ?, ?)', data);
        }
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.getAllKatalog = async () => {
    try {
        const [rows] = await query('SELECT * FROM katalog ORDER BY id DESC');
        return {
            success: true,
            data: rows,
        }
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.insertKatalog = async (image) => {
    try {
        await query(`INSERT INTO katalog (image) VALUES ('${image}')`);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};

exports.deleteKatalogById = async (id) => {
    try {
        const [katalog] = await query(`SELECT * FROM katalog WHERE id = '${id}'`);
        if (katalog.length <= 0) {
            return {
                success: false,
                message: `Katalog dengan ID ${id} tidak ditemukan`,
            }
        }
        fs.unlink(`./public/${katalog[0]['image']}`, (err) => {
            if (err) console.log(err);
        });
        await query(`DELETE FROM katalog WHERE id = '${id}'`);
        return { success: true };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        }
    }
};
