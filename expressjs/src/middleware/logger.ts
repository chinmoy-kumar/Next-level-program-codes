import type { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = async (req: Request, res: Response, next: NextFunction) => {
    //   console.log('Method-> URL -> Time:',req.method, req.url, Date.now());
    const log = `\n Method : ${req.method} | URL: ${req.url} | Time: ${Date.now()}\n`;

    // create logger file
    fs.appendFile("logger.txt", log, (err) => {
        if (err) {
            console.log(err);
        }
    });
    next();
};

export default logger;
