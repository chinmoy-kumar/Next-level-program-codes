import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import { json } from "stream/consumers";
import routeHandler from "./routes/route";
import config from "./config";

const server: Server = createServer(
    (req: IncomingMessage, res: ServerResponse) => {
        // console.log("Request: ", req);
        // console.log("Response: ", res);
        // console.log(req.url)
        // console.log(req.method)
        routeHandler(req, res)
    },
); 

// server.listen(port, function)
server.listen(config.port, () => {
    console.log(`Server is running on ${config.port}`);
});
