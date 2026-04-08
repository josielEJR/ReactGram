const mongoose = require('mongoose');
const dbUSer = process.env.DB_USER;
const dbPassword = process.env.DB_PASS;

const conn = async () => {
    try {
        const dbConn = await mongoose.connect(
            `mongodb+srv://${dbUSer}:${dbPassword}@cluster0.lpwqei1.mongodb.net/?appName=Cluster0`
        );

        console.log('Database conectado com sucesso');
        return dbConn;
    } catch (error) {
        console.log('Erro ao conectar com o banco de dados', error);
    }
};

conn();

module.exports = conn;
