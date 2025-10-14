import {
    ExceptionFilter,
    Logger,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Catch
} from "@nestjs/common";
import { Response, Request } from "express";

@Catch() // 1. @Catch() แบบไม่มี Argument จะดักจับ Exception ทุกชนิด
export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        // 2. กำหนด Status Code โดยเช็คว่า Error เป็น HttpException หรือไม่
        //    ถ้าใช่ (เช่น NotFoundException) ให้ใช้ Status Code ของมัน
        //    ถ้าไม่ใช่ (เป็น Error ที่ไม่คาดคิด) ให้เป็น 500 Internal Server Error
        const status =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;

        // 3. กำหนด Message
        const message =
            exception instanceof HttpException
                ? exception.getResponse()
                : 'Internal server error';

        // Log Error ที่ไม่คาดคิดไว้ในระบบของเรา
        if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
            this.logger.error(`Unhandled Exception: ${exception}`, (exception as Error).stack);
        }

        // 4. สร้าง Response JSON รูปแบบใหม่ที่เราต้องการ
        const responseBody = {
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            message:
                typeof message === 'string'
                    ? message
                    : (message as any).message || message,
        };

        response.status(status).json(responseBody);
    }
}