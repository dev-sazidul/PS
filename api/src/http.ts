import { ArgumentsHost, CallHandler, Catch, ExceptionFilter, ExecutionContext, HttpException, Injectable, NestInterceptor } from "@nestjs/common"
import { Request, Response } from "express"
import { Observable, tap } from "rxjs"

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>()
    if (exception instanceof HttpException) {
      const body = exception.getResponse()
      const detail =
        typeof body === "string"
          ? body
          : typeof body === "object" && body && "detail" in body
            ? String((body as { detail: unknown }).detail)
            : typeof body === "object" && body && "message" in body
              ? Array.isArray((body as { message: unknown }).message)
                ? (body as { message: string[] }).message.join("; ")
                : String((body as { message: unknown }).message)
              : "Request failed"
      response.status(exception.getStatus()).json({ detail })
      return
    }
    console.error(exception)
    response.status(500).json({ detail: "Internal server error" })
  }
}

@Injectable()
export class PublicCacheInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp()
    const request = http.getRequest<Request>()
    const response = http.getResponse<Response>()
    return next.handle().pipe(
      tap(() => {
        const path = request.originalUrl || request.url || ""
        if (request.method === "GET" && path.startsWith("/api/") && !request.headers.authorization && response.statusCode === 200) {
          response.setHeader("Cache-Control", "public, max-age=30")
        }
      }),
    )
  }
}
