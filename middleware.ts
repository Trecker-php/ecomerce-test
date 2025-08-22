import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Definición de rutas permitidas por rol
const roleBasedRoutes: { [key: string]: string } = {
    admin: "/admin",
    officer: "/officer",
    support: "/support",
    user: "/",
};

// Rutas públicas que no requieren autenticación
const publicRoutes = ['/', '/i', '/unauthorized', /^\/c\/.*$/, /^\/p\/.*$/, '/ubicaciones', '/registrarse'];

// Rutas restringidas (no accesibles para usuarios regulares)
const restrictedRoutes = /^\/(?:admin|officer|support)/;

// Lista de extensiones de archivos estáticos
const staticExtensions = [
    'css', 'scss',
    'js', 'jsx', 'ts', 'tsx',
    'png', 'jpg', 'jpeg', 'gif', 'svg', 'ico',
    'mp4', 'webm', 'ogg',
    'woff', 'woff2', 'ttf', 'eot',
    'json',
    'map'
];

function isStaticFile(pathname: string): boolean {
    return staticExtensions.some(ext => pathname.endsWith(`.${ext}`));
}

function isPublicRoute(pathname: string): boolean {
    // Verifica si es la ruta raíz exacta
    if (pathname === '/') return true;
    
    // Verifica otras rutas públicas
    return publicRoutes.some(route => 
        route !== '/' && (typeof route === 'string' ? pathname.startsWith(route) : route.test(pathname))
    );
}

function isRoleAllowed(pathname: string, userRole: string): boolean {
    // Para usuarios regulares, permitir todo excepto rutas restringidas
    if (userRole === 'user') {
        return !restrictedRoutes.test(pathname);
    }

    // Para roles administrativos, solo permitir sus rutas específicas
    if (!roleBasedRoutes[userRole]) return false;
    const baseRoute = roleBasedRoutes[userRole];
    return pathname === baseRoute || pathname.startsWith(`${baseRoute}/`);
}

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Permitir acceso directo a archivos estáticos
    if (isStaticFile(pathname)) {
        return NextResponse.next();
    }

    // Permitir acceso a rutas públicas, incluyendo la ruta raíz
    if (isPublicRoute(pathname)) {
        return NextResponse.next();
    }

    try {
        const response = await fetch("http://localhost:3030/auth/verify-token", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ 
                token: request.cookies.get('token')?.value 
            }),
        });
        

        if (!response.ok) {
            throw new Error('Token verification failed');
        }

        const result = await response.json();

        if (!result.success) {
            return NextResponse.redirect(new URL('/i', request.url));
        }

        const userRole = result.data.user.role;

        // Agregar lógica para bloquear el acceso a '/' para roles específicos
        if (['admin', 'support', 'officer'].includes(userRole) && pathname === '/') {
            return NextResponse.redirect(new URL('/unauthorized', request.url));
        }

        if (!isRoleAllowed(pathname, userRole)) {
            const targetRoute = roleBasedRoutes[userRole];
            if (targetRoute) {
                return NextResponse.redirect(new URL(targetRoute, request.url));
            }
            return NextResponse.redirect(new URL('/unauthorized', request.url));
        }

        return NextResponse.next();

    } catch (error) {
        throw new Error('Middleware error:')
        return NextResponse.redirect(new URL('/i', request.url));
    }
}

// Configuración del matcher para el middleware
export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*$).*)',
    ],
      //matcher: ["/admin/:path*", "/profile/:path*"],

};  