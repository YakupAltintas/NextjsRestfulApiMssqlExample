// const msSql = require("mssql");


// async function getAllUsers() {
//     try {
//         let pool = await sql.connect(config);
//         const result = await pool.request().query("SELECT * FROM Users");
//         return result.recordset;
//     } catch (err) {
//         console.error("getAllUsers Hata:", err);
//         return [];
//     }
// }

// async function updateUser(id, newUsername, newEmail) {
//     try {
//         let pool = await sql.connect(config);
//         const result = await pool.request()
//             .input("id", sql.Int, id)
//             .input("username", sql.VarChar, newUsername)
//             .input("email", sql.VarChar, newEmail)
//             .query("UPDATE Users SET username = @username, email = @email WHERE id = @id");

//         console.log("Kullanıcı güncellendi");
//     } catch (err) {
//         console.error("updateUser Hata:", err);
//     }
// }

// async function deleteUser(id) {
//     try {
//         let pool = await sql.connect(config);
//         await pool.request()
//             .input("id", sql.Int, id)
//             .query("DELETE FROM Users WHERE id = @id");

//         console.log("Kullanıcı silindi");
//     } catch (err) {
//         console.error("deleteUser Hata:", err);
//     }
// }

// const getDetail = async (req, res) => {
//     try {
//         const { id } = req.params;

//         let pool = await sql.connect(process.env.MSSQL_CONNECT);
//         const result = await pool.request()
//             .input("id", sql.Int, id)
//             .query("SELECT id, username, email FROM Users WHERE id = @id");

//         const user = result.recordset[0];

//         if (!user) {
//             return res.status(404).json({ message: "Kullanıcı bulunamadı." });
//         }

//         res.status(200).json({
//             status: "OK",
//             user
//         });

//     } catch (err) {
//         console.error("Kullanıcı detayı hatası:", err);
//         res.status(500).json({ message: err.message });
//     }
// };


// module.exports = deleteUser, getAllUsers, updateUser, getDetail;