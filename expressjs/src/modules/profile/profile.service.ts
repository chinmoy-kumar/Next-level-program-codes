import { pool } from "../../db";

const createProfileIntoDB = async (payload:any) => {

    const {customer_id, bio, address, phone, gender} = payload;

    const customer = await pool.query(`
        SELECT * FROM customers WHERE id = $1
        `, [customer_id]
    )

    if(customer.rowCount === 0){
        throw new Error("Customer not exists in the database!");
        
    }

    const result = await pool.query(
        `
        INSERT INTO profile(customer_id, bio, address, phone, gender) VALUES($1, $2, $3, $4, $5)
        RETURNING *
        `,
        [customer_id, bio, address, phone, gender],
    );
    return result;
};

export const profileService = {
    createProfileIntoDB,
};
