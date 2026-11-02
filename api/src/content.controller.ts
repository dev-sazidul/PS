import { Body, Controller, Delete, Get, HttpCode, HttpException, Param, Post, Put, Query, Req } from "@nestjs/common"
import { Request } from "express"
import { optionalAdmin, requireAdmin, requireDatabase } from "./auth"
import { createDocument, deleteDocument, getDocument, listDocuments, updateDocument } from "./repository"
import { SPECS, Spec } from "./specs"
import { queryBool, queryInt, queryString } from "./text"

function filtersOf(spec: Spec, query: Record<string, unknown>) {
  return {
    featured: queryBool(query.featured),
    category: queryString(query.category) || undefined,
    industry: queryString(query.industry) || undefined,
    department: queryString(query.department) || undefined,
  }
}

export function contentControllers() {
  return SPECS.map((spec) => {
    @Controller(spec.route)
    class ResourceController {
      @Get()
      async list(@Req() req: Request, @Query() query: Record<string, unknown>) {
        requireDatabase()
        const admin = await optionalAdmin(req)
        if (spec.adminOnly && !admin) throw new HttpException({ detail: "Not authenticated" }, 401)
        const publishedOnly = !(queryBool(query.include_unpublished) && admin)
        return listDocuments(spec, {
          q: queryString(query.q).slice(0, 120),
          page: queryInt(query.page, 1, 1, 100000),
          pageSize: queryInt(query.page_size, 24, 1, 100),
          publishedOnly,
          filters: filtersOf(spec, query),
        })
      }

      @Get(":key")
      async getOne(@Req() req: Request, @Param("key") key: string) {
        requireDatabase()
        const admin = await optionalAdmin(req)
        return getDocument(spec, key, Boolean(admin))
      }

      @Post()
      @HttpCode(201)
      async create(@Req() req: Request, @Body() body: Record<string, unknown>) {
        requireDatabase()
        const admin = await optionalAdmin(req)
        return createDocument(spec, body ?? {}, Boolean(admin))
      }

      @Put(":key")
      async update(@Req() req: Request, @Param("key") key: string, @Body() body: Record<string, unknown>) {
        requireDatabase()
        await requireAdmin(req)
        return updateDocument(spec, key, body ?? {})
      }

      @Delete(":key")
      @HttpCode(204)
      async remove(@Req() req: Request, @Param("key") key: string) {
        requireDatabase()
        await requireAdmin(req)
        await deleteDocument(spec, key)
      }
    }
    Object.defineProperty(ResourceController, "name", { value: `${spec.collection}Controller` })
    return ResourceController
  })
}
