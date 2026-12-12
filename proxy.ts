import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './i18n/routing'

const handleLocale = createMiddleware(routing)

export default function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  if ((pathname === '/en/products' || pathname === '/ru/products') && searchParams.has('series')) {
    const destination = request.nextUrl.clone()
    destination.pathname = `${pathname}/more`
    return NextResponse.redirect(destination, 308)
  }

  return handleLocale(request)
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
