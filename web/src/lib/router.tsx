"use client"

import NextLink from "next/link"
import { usePathname, useRouter, useSearchParams as useNextSearchParams } from "next/navigation"
import { useEffect, useMemo, useState, type ComponentProps, type ReactNode } from "react"

export function useLocation() {
  const pathname = usePathname() || "/"
  const [hash, setHash] = useState("")
  useEffect(() => {
    const sync = () => setHash(window.location.hash)
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [pathname])
  return { pathname, hash }
}

export function useSearchParams(): [URLSearchParams, (next: Record<string, string>) => void] {
  const current = useNextSearchParams()
  const pathname = usePathname() || "/"
  const router = useRouter()
  const params = useMemo(() => new URLSearchParams(current.toString()), [current])
  const setParams = (next: Record<string, string>) => {
    const search = new URLSearchParams()
    for (const [key, value] of Object.entries(next)) {
      if (value) search.set(key, value)
    }
    const query = search.toString()
    router.push(query ? `${pathname}?${query}` : pathname)
  }
  return [params, setParams]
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
