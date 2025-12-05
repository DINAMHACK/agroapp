import Link from 'next/link';
import { useRouter } from 'next/router';
import {
    HomeIcon,
    ClipboardDocumentListIcon,
    BeakerIcon,
    CurrencyDollarIcon,
    UserGroupIcon,
    ArrowLeftOnRectangleIcon
} from '@heroicons/react/24/outline';

export default function Layout({ children }) {
    const router = useRouter();

    if (router.pathname === '/login') {
        return <div className="min-h-screen bg-gray-100">{children}</div>;
    }

    const logout = () => {
        localStorage.removeItem('token');
        router.push('/login');
    };

    const navItems = [
        { name: 'Dashboard', href: '/', icon: HomeIcon },
        { name: 'Actividades', href: '/actividades', icon: ClipboardDocumentListIcon },
        { name: 'Insumos', href: '/insumos', icon: BeakerIcon },
        { name: 'Finanzas', href: '/finanzas', icon: CurrencyDollarIcon },
        { name: 'Personal', href: '/personal', icon: UserGroupIcon },
    ];

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="w-64 bg-white shadow-lg fixed h-full z-10 hidden md:flex flex-col">
                <div className="p-6 border-b border-gray-100">
                    <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
                        <span className="text-3xl">🌱</span> AgroApp
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = router.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                        ? 'bg-primary text-white shadow-md'
                                        : 'text-gray-600 hover:bg-green-50 hover:text-primary'
                                    }`}
                            >
                                <item.icon className="w-6 h-6" />
                                <span className="font-medium">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                        <ArrowLeftOnRectangleIcon className="w-6 h-6" />
                        <span className="font-medium">Cerrar Sesión</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="md:hidden fixed w-full bg-white shadow-sm z-20 p-4 flex justify-between items-center">
                <h1 className="text-xl font-bold text-primary">AgroApp</h1>
                <button onClick={logout} className="text-gray-500">
                    <ArrowLeftOnRectangleIcon className="w-6 h-6" />
                </button>
            </div>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 transition-all">
                <div className="max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
