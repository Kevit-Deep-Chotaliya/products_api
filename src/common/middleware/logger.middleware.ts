import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        console.log({
            method: req.method,
            url: req.originalUrl,
            timestamp: new Date().toISOString(),
        });

        next();
    }
}