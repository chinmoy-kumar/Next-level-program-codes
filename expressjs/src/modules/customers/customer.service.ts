import { pool } from "../../db";
import type { ICustomer } from "./customer.interface";
import { Result } from "pg";

const createCustomerIntoDB = async (payload: ICustomer) => {
    const { name, age, password, email } = payload;

    const result = await pool.query(
        `
        INSERT INTO customers(name, age, password, email) VALUES($1, $2, $3, $4) 
        RETURNING *
        `,
        [name, age, password, email],
    );

    return result;
};

const getAllCustomersIntoDB = async () => {
    const result = await pool.query(`
            SELECT * FROM customers;
            `);

    return result;
};

const getSingleCustomerIntoDB = async (id: string) => {
    const result = await pool.query(
        `
            SELECT * FROM customers WHERE id = $1
            `,
        [id],
    );
    return result;
};

const updateCustomerIntoDB = async (
    payload: Partial<ICustomer> & { is_Active?: boolean | null },
    id: string,
) => {
    const { name, password, age, is_Active } = payload;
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
        [name ?? null, password ?? null, age ?? null, is_Active ?? null, id],
    );
    return result;
};

const deleteCustomerIntoDB = async (id: string) => {
    const result = await pool.query(
        `
            DELETE FROM customers WHERE id = $1
            `,
        [id],
    );
    return result;
};

export const customerService = {
    createCustomerIntoDB,
    getAllCustomersIntoDB,
    getSingleCustomerIntoDB,
    updateCustomerIntoDB,
    deleteCustomerIntoDB,
};
