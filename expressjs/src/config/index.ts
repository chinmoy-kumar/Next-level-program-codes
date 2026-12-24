import dotenv from "dotenv";
import path from "path";
dotenv.config({
    path: path.join(process.cwd(), ".env"),
});


const jwtToken = process.env.jwtToken;
if (!jwtToken) throw new Error("jwtToken is missing from .env");

const config = {
    port: process.env.PORT,
    connection_string: process.env.DATABASE_URL as string,
    jwt_token: jwtToken,
};

export default config;
