import { Module, OnModuleInit } from "@nestjs/common"
import { AuthController } from "./auth.controller"
import { contentControllers } from "./content.controller"
import { connect, databaseConnected, ensureIndexes } from "./database"
import { ensureAdmin } from "./bootstrap"
import { MetaController, SiteController, ensureUploadDir } from "./site.controller"
import { getSettings } from "./config"

@Module({
  controllers: [MetaController, AuthController, SiteController, ...contentControllers()],
})
export class AppModule implements OnModuleInit {
  async onModuleInit() {
    const settings = getSettings()
    ensureUploadDir()
    if (settings.jwtSecret.includes("replace-with")) {
      console.warn("JWT_SECRET is still a placeholder. Set a long random secret before deployment.")
    }
    if (settings.adminPassword.includes("change-this")) {
      console.warn("ADMIN_PASSWORD is still the example value. Change it before deployment.")
    }
    try {
      await connect()
      await ensureIndexes()
      await ensureAdmin()
    } catch (error) {
      console.error("Database startup failed. API routes that need MongoDB will return 503.", error)
    }
    if (!databaseConnected()) console.warn("MongoDB is not connected.")
  }
}
