import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import type { IProduct } from "../types/product";
import { bodyParse } from "../utils/bodyParse";
import { sendResponse } from "../utils/sendResponse";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
    const url = req.url;
    const method = req.method;
    // console.log(url)

    const urlParams = url?.split("/");
    // console.log(urlParams)

    const id =
        urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;
    // console.log(id)

    //> Get all proucts
    //- GET -> ask for the data
    if (url === "/products" && method === "GET") {
        const products = productService();

        try {
            sendResponse(
                res,
                200,
                true,
                "Product retrived successfully!",
                products,
            );
        } catch (error) {
            sendResponse(res, 500, false, "Internal Server error.");
        }

        //> single product details
    } else if (method === "GET" && id !== null) {
        try {
            const products = productService(); // [{}, {}, {}]
            const product = products.find((p: IProduct) => p.id === id);

            if (!product) {
                return sendResponse(res, 404, false, "Product not found!");
            }

            sendResponse(
                res,
                200,
                true,
                "Product retrived successfully!",
                product,
            );
        } catch (error) {
            sendResponse(res, 500, false, "Internal Server error.");
        }

        //> POST -> send or create data
    } else if (method === "POST" && url === "/products") {
        try {
            const body = await bodyParse(req);
            // console.log(body);

            const newProduct = {
                id: Date.now(),
                ...body,
            };

            //- add new product into database (e.g: db.json)
            const products = productService();
            products.push(newProduct);
            createProduct(products);

            sendResponse(
                res,
                200,
                true,
                "Products created successfully!",
                newProduct,
            );
        } catch (error) {
            sendResponse(res, 500, false, "Internal Server error.");
        }

        //> PUT -> Update value -> (takes body and params)
    } else if (method === "PUT" && id !== null) {
        try {
            const body = await bodyParse(req);
            const products = productService();

            const index = products.findIndex((p: IProduct) => p.id === id);
            // console.log(index);

            if (index < 0) {
                res.writeHead(404, { "content-type": "application/json" });
                res.end(JSON.stringify({ message: "Product not found!" }));
            }

            // console.log(products[index]);
            products[index] = { id: products[index].id, ...body };
            createProduct(products);

            sendResponse(
                res,
                200,
                true,
                "Products update successfully!",
                products[index],
            );
        } catch (error) {
            sendResponse(res, 500, false, "Internal Server error.");
        }

        //> DELETE -> Delete value
    } else if (method === "DELETE" && id !== null) {
        try {
            const products = productService();

            const index = products.findIndex((p: IProduct) => p.id === id);

            if (index < 0) {
                res.writeHead(404, { "content-type": "application/json" });
                res.end(JSON.stringify({ message: "Product not found!" }));
            }

            //> splice concept
            // const arr = ["a", "b", "c"];
            // console.log(arr.splice(1, 1));
            // console.log(arr);

            products.splice(index, 1);
            createProduct(products);

            sendResponse(res, 200, true, "Product deleted successfully!");
        } catch (error) {
            sendResponse(res, 500, false, "Internal Server error.");
        }
    }
};

export default productController;
