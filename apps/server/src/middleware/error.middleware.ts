import type { Request, Response, NextFunction } from 'express';
import { AppError } from "../utils/AppError";

export const errorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
    let statusCode = 500;
    let messgae = "Internal Server Eror"

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        messgae = err.message;
    }
    console.error("Error:", err);
     return res.status(statusCode).json({
        status: "error",
        message: messgae
    })
}
