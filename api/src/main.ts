import "reflect-metadata"
import { RequestMethod } from "@nestjs/common"
import { NestFactory } from "@nestjs/core"
import { NestExpressApplication } from "@nestjs/platform-express"
import express from "express"
import { AppModule } from "./app.module"
import { getSettings } from "./config"
import { HttpExceptionFilter, PublicCacheInterceptor } from "./http"

async function bootstrap() {
  const settings = getSettings()
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { bodyParser: false })
  app.use(express.json({ limit: "2mb" }))
  app.enableCors({
    origin: settings.corsOrigins,
    credentials: true,
    methods: ["GET", "HEAD", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
  app.setGlobalPrefix("api/v1", {
    exclude: [
      { path: "/", method: RequestMethod.GET },
      { path: "sitemap.xml", method: RequestMethod.GET },
    ],
  })
  app.useGlobalFilters(new HttpExceptionFilter())
  app.useGlobalInterceptors(new PublicCacheInterceptor())
  app.use("/uploads", express.static(settings.uploadPath, { maxAge: "7d", fallthrough: true }))
  await app.listen(settings.port, "127.0.0.1")
  console.info(`FutureSolutionAI API listening on http://127.0.0.1:${settings.port}`)
}

bootstrap()
