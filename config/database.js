const msSql = require("mssql")
require('dotenv').config();
// const db = () => {
//     msSql.connect("80.93.220.166", {
//         useNewUrlParser: true,
//         useUnifiedTopology: true
//     }).then(() => {
//         console.log("Mssql db connected");
//     }).catch((error) => {
//         console.log(error)
//     });
// }
const config = {
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER, // IP veya sunucu adı
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

const db = async () => {
    try {
        await msSql.connect(config);
        console.log("MSSQL bağlantısı başarılı.");
    } catch (err) {
        console.error("Bağlantı hatası:", err);
    }
};

module.exports = db;


// const oracledb = require("oracledb");
// require("dotenv").config();

// const config = {
//     user: process.env.ORACLE_USER,
//     password: process.env.ORACLE_PASSWORD,
//     connectString: process.env.ORACLE_CONNECT_STRING, // örnek: 192.168.3.123:1521/BYZDB
// };

// const db = async () => {
//     try {
//         // Otomatik pool oluşturmak için önerilen yöntem
//         const connection = await oracledb.getConnection(config);
//         console.log("Oracle bağlantısı başarılı.");

//         // Bağlantı başarılıysa bir test sorgusu da yazabilirsin:
//         // const result = await connection.execute("SELECT 1 FROM dual");
//         // console.log(result);

//         await connection.close();
//     } catch (err) {
//         console.error("Oracle bağlantı hatası:", err);
//     }
// };

// module.exports = db;
