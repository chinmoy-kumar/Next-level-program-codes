import express, {
    type Application,
    type Request,
    type Response,
} from "express";

// to communicate with database
import {Pool} from "pg"


const app: Application = express(); // creates the server
const port = 5000;

// to use in-built or 3rd party middleware
app.use(express.json()); // to use in built body parser with JSON
app.use(express.text());
// extend: true for reciving nested data
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
    connectionString: "postgresql://neondb_owner:npg_uUBHZ5hbNKt1@ep-quiet-credit-bixkctnb.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
})
console.log(pool)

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
app.post("/", async (req: Request, res: Response) => {
    // console.log(req.body);
    const { name, age, password } = req.body;
    console.log(password)

    res.status(200).json({
        success: true,
        message: "Api has called",
        author: "Chinmoy",
        data: { name, age },
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
