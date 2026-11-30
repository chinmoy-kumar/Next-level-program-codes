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
            ...body
        }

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
    }
};

export default productController;
