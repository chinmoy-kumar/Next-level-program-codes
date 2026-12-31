import express, {
    type Application,
    type Request,
    type Response,
} from "express";

import config from "./config/index.js";
import { customerRoute } from "./modules/customers/customer.route.js";
import { profileRoute } from "./modules/profile/profile.router.js";
import { authRoute } from "./modules/auth/auth.route.js";
import logger from "./middleware/logger.js";

const app: Application = express(); // creates the server

// to use in-built or 3rd party middleware
app.use(express.json()); // to use in built body parser with JSON
app.use(express.text());
// extend: true for reciving nested data
app.use(express.urlencoded({ extended: true }));
// Custom logger middleware (Logger stores the history in logger.txt file)
app.use(logger);

app.use("/api/v1/customers", customerRoute);
app.use("/api/v1/profiles", profileRoute);
app.use("/api/v1/auth", authRoute);

// get
app.get("/", (req: Request, res: Response) => {
    // res.send("Hello World!");
    res.status(200).json({
        success: true,
        message: "This is root route",
        author: "Chinmoy",
    });
});

export default app;
