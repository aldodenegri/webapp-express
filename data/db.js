const mysql = require('mysql2');

const dbConfiguration = {
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_SCHEMA
}

function onDatabaseConnection(error){
    if (error)throw new Error("Errore di connessinone a DB")
    console.log('Connesso al database!');

}


const db = mysql.createConnection(dbConfiguration);
db.connect(onDatabaseConnection);
module.exports = db;