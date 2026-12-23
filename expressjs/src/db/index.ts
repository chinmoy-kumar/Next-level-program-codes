import config from "../config/index.js";
import { Pool } from "pg";

//> Connection string
export const pool = new Pool({
    connectionString: config.connection_string,
});
// console.log(pool)

//> Initialize Database
export const initDB = async () => {
    try {
        //- always write the query in template string
        await pool.query(`
            CREATE TABLE IF NOT EXISTS customers(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255),
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            age INT,
            is_active BOOLEAN DEFAULT true,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            );
            `);

        //- Create profile table and make one to one relation with customers table
        await pool.query(`CREATE TABLE IF NOT EXISTS profile(
            id SERIAL PRIMARY KEY,
            customer_id INT UNIQUE REFERENCES customers(id) ON DELETE CASCADE,
            bio TEXT, 

            address TEXT,
            phone VARCHAR(15),
            gender VARCHAR(15),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )`);

        console.log("Database Connected!");
    } catch (error) {
        console.log(error);
    }
};
