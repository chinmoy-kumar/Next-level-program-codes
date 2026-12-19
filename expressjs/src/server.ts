import express, {
    type Application,
    type Request,
    type Response,
} from "express";

// to communicate with database
import { Pool, Result } from "pg";
import config from "./config/index.js";

const app: Application = express(); // creates the server
const port = config.port;

// to use in-built or 3rd party middleware
app.use(express.json()); // to use in built body parser with JSON
app.use(express.text());
// extend: true for reciving nested data
app.use(express.urlencoded({ extended: true }));

//> Connection string
const pool = new Pool({
    connectionString: config.connection_string,
});
// console.log(pool)

//> Initialize Database
const initDB = async () => {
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

        console.log("Database Connected!");
    } catch (error) {
        console.log(error);
    }
};

initDB();

// get
app.get("/", (req: Request, res: Response) => {
    // res.send("Hello World!");
    res.status(200).json({
        success: true,
        message: "This is root route",
        author: "Chinmoy",
    });
});

//> Insert data using post method
app.post("/api/v1/customers", async (req: Request, res: Response) => {
    try {
        // console.log(req.body);
        const { name, age, password, email } = req.body;

        const result = await pool.query(
            `
        INSERT INTO customers(name, age, password, email) VALUES($1, $2, $3, $4) 
        RETURNING *
        `,
            [name, age, password, email],
        );

        // console.log(result);
        res.status(201).json({
            success: true,
            message: "Customer created!",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }
});

//> display list of all customers
app.get("/api/v1/customers", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`
            SELECT * FROM customers;
            `);
        // console.log(result);
        res.status(200).json({
            successs: true,
            message: "Customers retrived successfully!",
            data: result.rows,
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }
});

//> get/find single customer
//- Always write params after (:) symbol. Here id is a params.
app.get("/api/v1/customers/:id", async (req: Request, res: Response) => {
    try {
        const { id, v1 } = req.params; // req.params.id;
        const result = await pool.query(
            `
            SELECT * FROM customers WHERE id = $1
            `,
            [id],
        );
        // console.log(result)
        if (result.rowCount == 0) {
            res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }
        res.status(200).json({
            success: true,
            message: "User found!",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }
});

//> update customer informations
app.put("/api/v1/customers/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name, password, age, is_Active } = req.body;

        const result = await pool.query(
            `
            UPDATE customers SET
            name = COALESCE($1, name),
            password = COALESCE($2, password),
            age = COALESCE($3, age),
            is_Active = COALESCE($4, is_Active),
            updated_at = NOW()
            WHERE id = $5
            RETURNING *
            `,
            [
                name ?? null,
                password ?? null,
                age ?? null,
                is_Active ?? null,
                id,
            ],
        );
        // console.log(result);
        if (result.rowCount == 0) {
            res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }
        res.status(200).json({
            success: true,
            message: "Customer information updated!",
            data: result.rows[0],
        });
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }
});

//> delete customer
app.delete("/api/v1/customers/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `
            DELETE FROM customers WHERE id = $1
            `,
            [id],
        );
        if (result.rowCount == 0) {
            res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }
        // console.log(result);
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }
});

app.listen(config.port, () => {
    console.log(`Example app listening on port ${config.port}`);
});
