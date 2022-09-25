const fs = require('fs');
const uploadImage = require('../../helpers/uploadImage');
const productsModel = require('../../models/products');

exports.getProductById = async (req, res) => {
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

exports.getAllProducts = async (req, res) => {
    const products = await productsModel.getAllProducts();
    if (!products.success) {
        return res.json({
            success: products.success,
            message: products.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengambil data produk',
        data: products.data.map(product => ({
            ...product,
            image: `http://${req.headers.host}/public/${product.image}`,
        })),
    });
};

exports.insertProduct = (req, res) => {
    uploadImage(req, res, async (err) => {
        let errImg = '';
        if (req.file === undefined) {
            if (err === 'error-format') {
                errImg = 'Ekstensi gambar tidak diizinkan, mohon unggah gambar dengan ekstensi JPG, JPEG, atau PNG.';
            } else if (err = 'Unexpected field') {
                errImg = 'Belum memilih gambar';
            } else if (err) {
                errImg = 'Ukuran gambar yang di upload melebihi 2MB';
            } else {
                errImg = 'Belum memilih gambar';
            }
            return res.json({
                success: false,
                message: errImg,
            });
        } else {
            const {
                product_name: productName,
                unit,
                original_price: originalPrice,
                member_price: memberPrice,
                discount_price: discountPrice,
                description,
            } = req.body;

            const image = req.file.filename;

            if (
                !productName || productName.trim() === '' ||
                !unit || unit.trim() === '' ||
                !originalPrice || !memberPrice || !discountPrice ||
                !image || image.trim() === '' ||
                !description || description.trim() === ''
            ) {
                fs.unlink(`./public/${image}`, (err) => {
                    if (err) console.log(err);
                });
                return res.json({
                    success: false,
                    message: 'Semua kolom harus diisi',
                });
            }

            const dataProduct = [
                productName.trim(), unit.trim(), originalPrice, memberPrice, discountPrice, image.trim(), description.trim(), 0,
            ];
            const insertProduct = await productsModel.insertProduct(dataProduct);
            if (!insertProduct.success) {
                fs.unlink(`./public/${image}`, (err) => {
                    if (err) console.log(err);
                });
                return res.json({
                    success: insertProduct.success,
                    message: insertProduct.message,
                });
            }

            return res.json({
                success: true,
                message: 'Berhasil memasukkan produk',
            });
        }
    });
};

exports.insertKatalog = (req, res) => {
    uploadImage(req, res, async (err) => {
        let errImg = '';
        if (req.file === undefined) {
            if (err === 'error-format') {
                errImg = 'Ekstensi gambar tidak diizinkan, mohon unggah gambar dengan ekstensi JPG, JPEG, atau PNG.';
            } else if (err = 'Unexpected field') {
                errImg = 'Belum memilih gambar';
            } else if (err) {
                errImg = 'Ukuran gambar yang di upload melebihi 2MB';
            } else {
                errImg = 'Belum memilih gambar';
            }
            return res.json({
                success: false,
                message: errImg,
            });
        } else {
            const image = req.file.filename;
            const insertKatalog = await productsModel.insertKatalog(image);
            if (!insertKatalog.success) {
                fs.unlink(`./public/${image}`, (err) => {
                    if (err) console.log(err);
                });
                return res.json({
                    success: insertKatalog.success,
                    message: insertKatalog.message,
                });
            }

            return res.json({
                success: true,
                message: 'Berhasil memasukkan katalog',
            });
        }
    });
};

exports.updateFeatured = async (req, res) => {
    const { id } = req.params;
    const product = await productsModel.getProductById(id);
    if (!product.success) {
        return res.json({
            success: product.success,
            message: product.message,
        });
    }

    const newFeatured = product.data.featured === 1 ? 0 : 1;
    const updated = await productsModel.updateFeatured(id, newFeatured);
    if (!updated.success) {
        return res.json({
            success: updated.success,
            message: updated.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil mengganti featured produk',
    });
};

exports.deleteProductById = async (req, res) => {
    const { id } = req.params;
    const product = await productsModel.deleteProductById(id);
    if (!product.success) {
        return res.json({
            success: product.success,
            message: product.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil menghapus data produk',
    });
};

exports.deleteKatalogById = async (req, res) => {
    const { id } = req.params;
    const katalog = await productsModel.deleteKatalogById(id);
    if (!katalog.success) {
        return res.json({
            success: katalog.success,
            message: katalog.message,
        });
    }

    return res.json({
        success: true,
        message: 'Berhasil menghapus data katalog',
    });
};
