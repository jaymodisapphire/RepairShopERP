const sql = require("mssql");

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,

  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

const connectDB = async () => {
  try {
    await sql.connect(config);
    console.log("✅ SQL Server Connected");
  } catch (error) {
    console.error("❌ Database Connection Failed");
    console.error(error.message);
  }
};

module.exports = {
  sql,
  connectDB,
};
