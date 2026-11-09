import "dotenv/config" // needed to import from env , returns string as default  npm init -y for default package json
import {createPool} from "mysql2/promise" // no space between it
     
const pool = createPool({
    "user" : "root",   //user not username
    "password" : process.env.db_password, //should'nt be under quotes
    "port" : 3306,
    "host" : "localhost",
    "database" : "DEVQUIZ",
    waitForConnections:true,
    connectionLimit:10,
    queueLimit:10
})

export default pool;
//One important distinction: Routes decide where the request goes. 
// Controllers decide what happens. Models handle database operations.
