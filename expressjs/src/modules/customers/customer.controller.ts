import type { Request, Response } from "express";
import { pool } from "../../db";
import { customerService } from "./customer.service";
import { stringify } from "node:querystring";

const createCustomer = async (req: Request, res: Response) => {
    try {
        const result = await customerService.createCustomerIntoDB(req.body);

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
};

//> display list of all customers
const getAllCustomers = async (req: Request, res: Response) => {
    try {
        const result = await customerService.getAllCustomersIntoDB();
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
};

const getSingleCustomer = async (req: Request, res: Response) => {
    try {
        const { id } = req.params; // req.params.id;
        const result = await customerService.getSingleCustomerIntoDB(
            id as string,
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
};

const updateCustomerInfo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        const result = await customerService.updateCustomerIntoDB(
            req.body,
            id as string,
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
};

const deleteCustomer = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const result = await customerService.deleteCustomerIntoDB(id as string);

        if (result.rowCount == 0) {
            res.status(404).json({
                success: false,
                message: "User not found!",
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer deleted succesfully",
        });
        // console.log(result);
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error,
        });
    }
};

export const customerController = {
    createCustomer,
    getAllCustomers,
    getSingleCustomer,
    updateCustomerInfo,
    deleteCustomer,
};
