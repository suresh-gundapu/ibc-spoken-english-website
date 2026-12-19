import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// దీన్ని true చేస్తే సైట్ డౌన్ అవుతుంది, false చేస్తే లైవ్ అవుతుంది
const IS_MAINTENANCE_MODE = false; 

export function middleware(request: NextRequest) {
  if (IS_MAINTENANCE_MODE) {
    // విజిటర్ ఏ పేజీకి వెళ్లాలని చూసినా ఈ మెసేజ్ కనిపిస్తుంది
    return new NextResponse(
      `<html>
        <body style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;text-align:center;">
          <div>
            <h1>Site Under Maintenance</h1>
            <p>We will be back soon! Please contact the administrator.</p>
          </div>
        </body>
      </html>`,
      {
        status: 503,
        headers: { 'content-type': 'text/html' },
      }
    )
  }

  return NextResponse.next()
}

// ఏ ఏ రూట్స్ కి ఈ మిడిల్ వేర్ అప్లై అవ్వాలో ఇక్కడ సెట్ చేయాలి
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}