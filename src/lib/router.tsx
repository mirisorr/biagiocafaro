import { createContext, useCallback, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react'

type RouterValue = { path: string; navigate: (to: string) => void }

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

/* Base path the site is served from: '/' locally, '/<repo>/' on GitHub Pages.
   Routes inside the app never include it; it is added only to real URLs. */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const withBase = (to: string) => (to.startsWith('/') ? `${BASE}${to}` : to)
const currentPath = () => {
  const p = window.location.pathname
  return normalize(BASE && p.startsWith(BASE) ? p.slice(BASE.length) : p)
}

export function normalize(p: string) {
  if (!p) return '/'
  return p.endsWith('/') ? p : `${p}/`
}

function scrollToHash(hash: string) {
  const el = document.getElementById(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onPop = () => setPath(currentPath())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback(
    (to: string) => {
      const [rawPath, hash] = to.split('#')
      const next = normalize(rawPath || path)
      if (next === path) {
        if (hash) scrollToHash(hash)
        else window.scrollTo({ top: 0, behavior: 'smooth' })
        if (withBase(to) !== window.location.pathname + window.location.hash) window.history.pushState({}, '', withBase(to))
        return
      }
      window.history.pushState({}, '', withBase(hash ? `${next}#${hash}` : next))
      setPath(next)
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      if (hash) setTimeout(() => scrollToHash(hash), 80)
    },
    [path],
  )

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  return (
    <a
      href={withBase(to)}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
