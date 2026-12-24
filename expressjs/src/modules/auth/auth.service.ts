import bcrypt from "bcryptjs";
import { pool } from "../../db";
import jwt from "jsonwebtoken";
import config from "../../config";

const loginUserIntoDB = async (payload: {
    email: string;
    password: string;
}) => {
    const { email, password } = payload;
    //> check if the user exits
    const customer = await pool.query(
        `
        SELECT * FROM  customers WHERE email=$1
        `,
        [email],
    );
    // console.log(customer.rows[0])
    if (customer.rowCount == 0) {
        throw new Error("Invalid Credentials!");
    }
    //> Check if the password matched
    const matchPassword = await bcrypt.compare(
        password,
        customer.rows[0].password,
    );
    if (!matchPassword) {
        throw new Error("Invalid Credentials!");
    }

    //> check the user status
    if (customer.rows[0].is_Active) {
        throw new Error("Access denied!");
    }

    //> if pass all then generate JWT token
    const jwtPayload = {
        id: customer.rows[0].id,
        name: customer.rows[0].name,
        email: customer.rows[0].email,
    };

    const accessToken = jwt.sign(
        jwtPayload, config.jwt_token,
        { expiresIn: "1d" }
    );
    
    delete customer.rows[0].password;

    return { accessToken, customer: customer.rows[0] };
};

export const authService = {
    loginUserIntoDB,
};
