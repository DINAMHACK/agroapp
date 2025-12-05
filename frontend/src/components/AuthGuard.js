import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function AuthGuard({ children }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        // Rutas públicas que no requieren autenticación
        const publicPaths = ['/login', '/register'];
        const path = router.pathname.split('?')[0];

        // Si es una ruta pública, permitir acceso
        if (publicPaths.includes(path)) {
            setAuthorized(true);
            return;
        }

        // Verificar token
        const token = localStorage.getItem('token');
        if (!token) {
            setAuthorized(false);
            router.push({
                pathname: '/login',
                query: { returnUrl: router.asPath }
            });
        } else {
            setAuthorized(true);
        }
    }, [router]);

    // Mostrar nada o un loader mientras se verifica
    if (!authorized) {
        return null;
    }

    return children;
}
