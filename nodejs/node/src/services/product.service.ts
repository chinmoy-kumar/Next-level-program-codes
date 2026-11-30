import fs from "fs";
import path from "node:path";
import type { IProduct } from "../types/product";
import { platform } from "os";

//> JSON database connection string (URI)
//- process.cwd() -> returns current working directory path
const filePath = path.join(process.cwd(), "./src/database/db.json");

export const productService = () => {
    // console.log(process.cwd())
    // console.log(filePath)

    //> read the file data from the database & store in result
    //- utf-8 -> Human Readable [works same as toString()]
    const result = fs.readFileSync(filePath, "utf-8");

    //- toString() -> converts the buffer in human readable format [need to do this conversion if don't use utf-8]
    // console.log(result.toString())

    // console.log(result)
    return JSON.parse(result);
};

// store product data in the database
export const createProduct = (payload: IProduct[]) => {
    fs.writeFileSync(filePath, JSON.stringify(payload));
};
