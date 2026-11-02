"use client"

import NextLink from "next/link"
import { usePathname, useRouter, useSearchParams as useNextSearchParams, useParams as useNextParams } from "next/navigation"
import { Children, createContext, isValidElement, useContext, useEffect, useMemo, useState, type ComponentProps, type ReactElement, type ReactNode } from "react"

const ParamsContext = createContext<Record<string, string> | null>(null)
const OutletContext = createContext<ReactNode>(null)
const NavigationContext = createContext<unknown>(null)

export function NavigationProvider({ value, children }: { value: unknown; children: ReactNode }) {
  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

export function useOutletContext<T>() {
  return useContext(NavigationContext) as T
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>() {
  const routed = useContext(ParamsContext)
  const next = useNextParams()
  return (routed ?? next) as T
}

export function useLocation() {
  const pathname = usePathname() || "/"
  const [hash, setHash] = useState("")
  useEffect(() => {
    const sync = () => setHash(window.location.hash)
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [pathname])
  return { pathname, hash, search: "" }
}

export function useNavigate() {
  const router = useRouter()
  return (to: string | number) => {
    if (typeof to === "number") {
      window.history.go(to)
      return
    }
    router.push(to)
  }
}

export function useSearchParams(): [URLSearchParams, (next: Record<string, string> | URLSearchParams) => void] {
  const current = useNextSearchParams()
  const pathname = usePathname() || "/"
  const router = useRouter()
  const params = useMemo(() => new URLSearchParams(current.toString()), [current])
  const setParams = (next: Record<string, string> | URLSearchParams) => {
    const search = next instanceof URLSearchParams ? next : new URLSearchParams()
    if (!(next instanceof URLSearchParams)) {
      for (const [key, value] of Object.entries(next)) {
        if (value) search.set(key, value)
      }
    }
    const query = search.toString()
    router.push(query ? `${pathname}?${query}` : pathname)
  }
  return [params, setParams]
}

type RouteProps = { path?: string; index?: boolean; element?: ReactNode; children?: ReactNode }
type RouteElement = ReactElement<RouteProps>

function routeElements(children: ReactNode) {
  return Children.toArray(children).filter(isValidElement) as RouteElement[]
}

function matchPath(pattern: string, pathname: string) {
  if (pattern === "*") return { params: {} as Record<string, string>, rest: "" }
  const parts = pattern.split("/").filter(Boolean)
  const segments = pathname.split("/").filter(Boolean)
  if (parts.length > segments.length) return null
  const params: Record<string, string> = {}
  for (let index = 0; index < parts.length; index += 1) {
    const part = parts[index]
    if (part.startsWith(":")) params[part.slice(1)] = decodeURIComponent(segments[index])
    else if (part !== segments[index]) return null
  }
  return { params, rest: segments.slice(parts.length).join("/") }
}

function renderRoutes(children: ReactNode, pathname: string, inherited: Record<string, string>): ReactNode {
  const routes = routeElements(children)
  for (const route of routes) {
    const { path, index, element, children: nested } = route.props
    if (path === "*") continue
    if (index) {
      if (pathname === "") return <ParamsContext.Provider value={inherited}>{element}</ParamsContext.Provider>
      continue
    }
    if (!path && nested) {
      const inner = renderRoutes(nested, pathname, inherited)
      if (inner != null) {
        return (
          <ParamsContext.Provider value={inherited}>
            <OutletContext.Provider value={inner}>{element}</OutletContext.Provider>
          </ParamsContext.Provider>
        )
      }
      continue
    }
    if (!path) continue
    const matched = matchPath(path, pathname)
    if (!matched) continue
    const params = { ...inherited, ...matched.params }
    if (nested) {
      const inner = renderRoutes(nested, matched.rest, params)
      if (inner == null && matched.rest) continue
      return (
        <ParamsContext.Provider value={params}>
          <OutletContext.Provider value={inner}>{element}</OutletContext.Provider>
        </ParamsContext.Provider>
      )
    }
    if (matched.rest) continue
    return <ParamsContext.Provider value={params}>{element}</ParamsContext.Provider>
  }
  const star = routes.find((route) => route.props.path === "*")
  return star ? star.props.element ?? null : null
}

export function Routes({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/"
  const relative = pathname.replace(/^\/admin\/?/, "")
  return <>{renderRoutes(children, relative, {})}</>
}

export function Route(_props: RouteProps) {
  return null
}

export function Outlet() {
  return <>{useContext(OutletContext)}</>
}

export function Navigate({ to, replace }: { to: string; replace?: boolean }) {
  const router = useRouter()
  useEffect(() => {
    if (replace) router.replace(to)
    else router.push(to)
  }, [replace, router, to])
  return null
}

type LinkProps = Omit<ComponentProps<typeof NextLink>, "href"> & { to?: string; href?: string }

export function Link({ to, href, ...rest }: LinkProps) {
  return <NextLink href={to ?? href ?? "/"} {...rest} />
}

type NavLinkProps = Omit<ComponentProps<typeof NextLink>, "href" | "className" | "children"> & {
  to: string
  end?: boolean
  className?: string | ((state: { isActive: boolean }) => string)
  children?: ReactNode | ((state: { isActive: boolean }) => ReactNode)
}

export function NavLink({ to, end, className, children, ...rest }: NavLinkProps) {
  const pathname = usePathname() || "/"
  const isActive = to === "/" || end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`)
  const classNameValue = typeof className === "function" ? className({ isActive }) : className
  const content = typeof children === "function" ? children({ isActive }) : children
  return (
    <NextLink href={to} className={classNameValue} {...rest}>
      {content}
    </NextLink>
  )
}
