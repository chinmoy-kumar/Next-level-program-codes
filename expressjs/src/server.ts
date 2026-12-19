import express, {
    type Application,
    type Request,
    type Response,
} from "express";

// to communicate with database
import { Pool, Result } from "pg";

const app: Application = express(); // creates the server
const port = 5000;

// to use in-built or 3rd party middleware
app.use(express.json()); // to use in built body parser with JSON
app.use(express.text());
// extend: true for reciving nested data
app.use(express.urlencoded({ extended: true }));

//> Connection string
const pool = new Pool({
    connectionString:
        "postgresql://neondb_owner:npg_uUBHZ5hbNKt1@ep-quiet-credit-bixkctnb.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require",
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

// post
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

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
