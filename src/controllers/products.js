const productsModel = require('../models/products');

exports.getFeatured = async (req, res) => {
    const { limit } = req.query;
    const products = await productsModel.getFeatured(limit);
    if (!products.success) {
        return res.json({
            success: products.success,
            message: products.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data produk featured',
        data: products.data.map(product => ({
            id: product.id,
            product_name: product.product_name,
            image: `http://${req.headers.host}/public/${product.image}`,
        })),
    });
};

exports.getAllKatalog = async (req, res) => {
    const products = await productsModel.getAllKatalog();
    if (!products.success) {
        return res.json({
            success: products.success,
            message: products.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data katalog',
        data: products.data.map(product => ({
            id: product.id,
            image: `http://${req.headers.host}/public/${product.image}`,
        })),
    });
};

exports.getPromo = async (req, res) => {
    const { limit, orderby } = req.query;
    const products = await productsModel.getPromo(limit, orderby);
    if (!products.success) {
        return res.json({
            success: products.success,
            message: products.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data produk promo',
        data: products.data.map(product => ({
            ...product,
            image: `http://${req.headers.host}/public/${product.image}`,
        })),
    });
};

exports.detailProduct = async (req, res) => {
    const { id } = req.params;
    const product = await productsModel.getProductById(id);
    if (!product.success) {
        return res.json({
            success: product.success,
            message: product.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data produk',
        data: {
            ...product.data,
            image: `http://${req.headers.host}/public/${product.data.image}`,
        },
    });
};

exports.getCartUser = async (req, res) => {
    const userId = req.userId;
    const carts = await productsModel.getCartByUser(userId);
    if (!carts.success) {
        return res.json({
            success: carts.success,
            message: carts.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data cart',
        data: carts.data.map(product => ({
            ...product,
            image: `http://${req.headers.host}/public/${product.image}`,
        })),
    });
};

exports.activateProduct = async (req, res) => {
    const { product_id: productId, quantity } = req.body;

    if (!productId) {
        return res.json({
            success: false,
            message: 'Pastikan ID produk diisi',
        });
    }

    const product = await productsModel.getProductById(productId);
    if (!product.success) {
        return res.json({
            success: product.success,
            message: product.message,
        });
    }

    const userId = req.userId;
    const activated = await productsModel.activateProduct(productId, userId, quantity);
    if (!activated.success) {
        return res.json({
            success: activated.success,
            message: activated.message,
        });
    }

    return res.json({
        success: true,
        message: quantity === 0 ? 'Berhasil menghapus produk' : 'Berhasil activate produk',
    });
};
