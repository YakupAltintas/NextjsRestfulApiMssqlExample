const msSql = require("mssql");

// const AutcSchema = new msSql.Schema({
//     username: {
//         type: String,
//         required: true,
//         trim: true
//     },
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     password: {
//         type: String,
//         required: true,
//     },
//     date: {
//         type: Date,
//         default: new Date()
//     }
// })

async function insertUser(username, email, password) {
    try {
        let pool = await sql.connect(config);
        const result = await pool.request()
            .input('username', sql.VarChar, username)
            .input('email', sql.VarChar, email)
            .input('password', sql.VarChar, password)
            .query(`INSERT INTO Users (username, email, password) VALUES (@username, @email, @password)`);
        console.log("Kullanıcı eklendi");
    } catch (err) {
        console.error("Hata:", err);
    }
}



module.exports = insertUser, getAllUsers, deleteUser, updateUser; 