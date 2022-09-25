const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
process.env.TZ = 'Asia/Jakarta';

const authRoutes = require('./src/routes/auth');
const adminProductRoutes = require('./src/routes/admin/product');
const userRoutes = require('./src/routes/user');
const productRoutes = require('./src/routes/product');
const membersRoutes = require('./src/routes/members');
const ordersRoutes = require('./src/routes/orders');
const adminOrdersRoutes = require('./src/routes/admin/orders');
const adminMembersRoutes = require('./src/routes/admin/members');

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));
app.use("/public", express.static(path.join(__dirname, "public")));

// ROUTES
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Selamat datang di Grocery API.',
    });
});

app.use('/auth', authRoutes);
app.use('/admin/products', adminProductRoutes);
app.use('/user', userRoutes);
app.use('/products', productRoutes);
app.use('/members', membersRoutes);
app.use('/orders', ordersRoutes);
app.use('/admin/orders', adminOrdersRoutes);
app.use('/admin/members', adminMembersRoutes);

app.listen(PORT, (err) => {
    if (err) console.log(err);
    console.log(`Server is running on PORT ${PORT}`);
});
