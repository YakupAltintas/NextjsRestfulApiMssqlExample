const sql = require("mssql");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const getUsers = async (req, res) => {
    try {
        let pool = await sql.connect(process.env.MSSQL_CONNECT);
        const result = await pool.request().query("SELECT id, username, email FROM Users");

        res.status(200).json({
            status: "OK",
            users: result.recordset
        });
    } catch (err) {
        console.error("Kullanıcıları çekme hatası:", err);
        res.status(500).json({ message: err.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, email } = req.body;

        let pool = await sql.connect(process.env.MSSQL_CONNECT);
        await pool.request()
            .input("id", sql.Int, id)
            .input("username", sql.VarChar, username)
            .input("email", sql.VarChar, email)
            .query("UPDATE Users SET username = @username, email = @email WHERE id = @id");

        res.status(200).json({ status: "OK", message: "Kullanıcı güncellendi." });
    } catch (err) {
        console.error("Güncelleme hatası:", err);
        res.status(500).json({ message: err.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        let pool = await sql.connect(process.env.MSSQL_CONNECT);
        await pool.request()
            .input("id", sql.Int, id)
            .query("DELETE FROM Users WHERE id = @id");

        res.status(200).json({ status: "OK", message: "Kullanıcı silindi." });
    } catch (err) {
        console.error("Silme hatası:", err);
        res.status(500).json({ message: err.message });
    }
};

const getDetailUser = async (req, res) => {
    try {
        const { id } = req.params;

        let pool = await sql.connect(process.env.MSSQL_CONNECT);
        const result = await pool.request()
            .input("id", sql.Int, id)
            .query("SELECT id, username, email FROM Users WHERE id = @id");

        const user = result.recordset[0];

        if (!user) {
            return res.status(404).json({ message: "Kullanıcı bulunamadı." });
        }

        res.status(200).json({
            status: "OK",
            user
        });

    } catch (err) {
        console.error("Kullanıcı detayı hatası:", err);
        res.status(500).json({ message: err.message });
    }
};

module.exports = { deleteUser, updateUser, getUsers, getDetailUser };