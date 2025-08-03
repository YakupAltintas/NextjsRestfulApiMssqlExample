// const Auth = require('../models/auth.js')
// const bcrypt = require('bcryptjs')
// const jwt = require('jsonwebtoken')

// const register = async (req, res) => {
//     try {
//         const { username, email, password } = req.body;
//         const user = await Auth.findOne({ email });

//         if (user) {
//             return res.status(500).json({
//                 message: "Mail hesabı zaten mevcut"
//             })
//         }

//         if (password < 6) {
//             return res.status(500).json({
//                 message: "parolanız 6 karakterden az olamaz"
//             })
//         }

//         const passwordHash = await bcrypt.hash(password, 12)
//         const newUser = await Auth.create({ username, email, password: passwordHash })
//         const userToken = jwt.sign({ id: newUser.id }, process.env.SECRET_TOKEN, { expiresIn: '1h' })

//         res.status(201).json({
//             status: "OK",
//             newUser,
//             userToken
//         })
//     }
//     catch (error) {
//         res.status(500).json({ message: error.message })
//     }
// }

// const login = async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const user = await Auth.findOne({ email });
//         if (!user) {
//             return res.status(500).json({ message: "Böyle bir kullanıcı bulunamadı" });
//         }
//         const comparePassword = await bcrypt.compare(password, user.password);
//         if (!comparePassword) {
//             return res.status(500).json({ message: "Parola hatalı" });
//         }

//         const token = jwt.sign({ id: user.id }, process.env.SECRET_TOKEN, { expiresIn: '1h' });
//         res.status(200).json({
//             status: "OK",
//             user,
//             token
//         })
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// }

const sql = require("mssql");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        let pool = await sql.connect();

        // 1. Kullanıcı var mı kontrol et
        const existing = await pool.request()
            .input("email", sql.VarChar, email)
            .query("SELECT * FROM Users WHERE email = @email");

        if (existing.recordset.length > 0) {
            return res.status(400).json({ message: "Bu mail adresi zaten kullanılıyor." });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Şifre en az 6 karakter olmalı." });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        // 2. Yeni kullanıcı ekle
        await pool.request()
            .input("username", sql.VarChar, username)
            .input("email", sql.VarChar, email)
            .input("password", sql.VarChar, hashedPassword)
            .query("INSERT INTO Users (username, email, password) VALUES (@username, @email, @password)");

        // 3. Token üret
        const token = jwt.sign({ email }, process.env.SECRET_TOKEN, { expiresIn: "1h" });

        res.status(201).json({
            status: "OK",
            user: { username, email },
            token
        });

    } catch (err) {
        console.error("Kayıt hatası:", err);
        res.status(500).json({ message: err.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        let pool = await sql.connect();

        const result = await pool.request()
            .input("email", sql.VarChar, email)
            .query("SELECT * FROM Users WHERE email = @email");

        const user = result.recordset[0];

        if (!user) {
            return res.status(400).json({ message: "Kullanıcı bulunamadı." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Parola yanlış." });
        }

        const token = jwt.sign({ email }, process.env.SECRET_TOKEN, { expiresIn: "1h" });

        res.status(200).json({
            status: "OK",
            user: { id: user.id, email: user.email, username: user.username },
            token
        });

    } catch (err) {
        console.error("Giriş hatası:", err);
        res.status(500).json({ message: err.message });
    }
};


module.exports = { register, login }