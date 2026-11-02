import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { HttpException } from "@nestjs/common"
import { getSettings } from "./config"

export function hashPassword(password: string) {
  return bcrypt.hashSync(password, bcrypt.genSaltSync())
}

export function verifyPassword(password: string, passwordHash: string) {
  try {
    return bcrypt.compareSync(password, passwordHash)
  } catch {
    return false
  }
}

export function createAccessToken(subject: string, role: string) {
  const settings = getSettings()
  return jwt.sign({ sub: subject, role }, settings.jwtSecret, {
    algorithm: "HS256",
    expiresIn: settings.jwtExpireMinutes * 60,
  })
}

export function decodeAccessToken(token: string) {
  const settings = getSettings()
  try {
    return jwt.verify(token, settings.jwtSecret, { algorithms: ["HS256"] }) as { sub?: string; role?: string }
  } catch {
    throw new HttpException({ detail: "Invalid or expired token" }, 401)
  }
}
