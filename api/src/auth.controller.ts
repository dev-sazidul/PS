import { Body, Controller, Get, HttpCode, HttpException, Post, Req } from "@nestjs/common"
import { Request } from "express"
import { publicAdmin, requireAdmin, requireDatabase } from "./auth"
import { getDb } from "./database"
import { loginSchema, passwordSchema } from "./schemas"
import { createAccessToken, hashPassword, verifyPassword } from "./security"
import { validationDetail } from "./repository"
import { utcnow } from "./text"

@Controller("auth")
export class AuthController {
  @Post("login")
  @HttpCode(200)
  async login(@Body() body: unknown) {
    requireDatabase()
    const parsed = loginSchema.safeParse(body)
    if (!parsed.success) throw new HttpException({ detail: validationDetail(parsed.error) }, 422)
    const email = parsed.data.email.toLowerCase()
    const admin = await getDb().collection("admins").findOne({ email })
    const valid = Boolean(admin) && verifyPassword(parsed.data.password, String(admin?.password_hash || ""))
    if (!valid || !admin) throw new HttpException({ detail: "Invalid email or password" }, 401)
    return { access_token: createAccessToken(email, "admin"), token_type: "bearer", admin: publicAdmin(admin as Record<string, unknown>) }
  }

  @Get("me")
  async me(@Req() req: Request) {
    requireDatabase()
    return publicAdmin((await requireAdmin(req)) as Record<string, unknown>)
  }

  @Post("change-password")
  @HttpCode(200)
  async changePassword(@Req() req: Request, @Body() body: unknown) {
    requireDatabase()
    const admin = await requireAdmin(req)
    const parsed = passwordSchema.safeParse(body)
    if (!parsed.success) throw new HttpException({ detail: validationDetail(parsed.error) }, 422)
    if (!verifyPassword(parsed.data.current_password, String(admin.password_hash || ""))) {
      throw new HttpException({ detail: "Current password is incorrect" }, 400)
    }
    await getDb().collection("admins").updateOne(
      { _id: admin._id },
      { $set: { password_hash: hashPassword(parsed.data.new_password), updated_at: utcnow() } },
    )
    return { updated: true }
  }
}
