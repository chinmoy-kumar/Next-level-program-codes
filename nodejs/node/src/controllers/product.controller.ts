import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import type { IProduct } from "../types/product";
import { bodyParse } from "../utils/bodyParse";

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

        res.writeHead(200, { "content-type": "application/json" });
        res.end(
            JSON.stringify({
                message: "Products retrived successfully!",
                data: products,
            }),
        );

        //> single product details
    } else if (method === "GET" && id !== null) {
        const products = productService(); // [{}, {}, {}]
        const product = products.find((p: IProduct) => p.id === id);

        if (!product) {
            res.writeHead(404, { "content-type": "application/json" });
            res.end(JSON.stringify({ message: "Product not found!" }));
        }

        res.writeHead(200, { "content-type": "application/json" });
        res.end(
            JSON.stringify({
                message: "Products retrived successfully!",
                data: product,
            }),
        );

        //> POST -> send or create data
    } else if (method === "POST" && url === "/products") {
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

        res.writeHead(201, { "content-type": "application/json" });
        res.end(
            JSON.stringify({
                message: "Products created successfully!",
                data: newProduct,
            }),
        );
        //> PUT -> Update value -> (takes body and params)
    } else if (method === "PUT" && id !== null) {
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

        res.writeHead(200, { "content-type": "application/json" });
        res.end(
            JSON.stringify({
                message: "Products update successfully!",
                data: products[index],
            }),
        );

        //> DELETE -> Delete value
    } else if (method === "DELETE" && id !== null) {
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

        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ message: "Product deleted successfully!" }));
    }
};

export default productController;
