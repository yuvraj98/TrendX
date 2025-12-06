import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/useUIStore';
import {
    BarChart3,
    Users,
    Settings,
    Home,
    Flame,
    LogOut,
    FileText,
    Upload
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

const Sidebar = () => {
    const { isSidebarOpen } = useUIStore();
    const location = useLocation();
    const logout = useAuthStore(state => state.logout);
    const user = useAuthStore(state => state.user);

    const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

    const links = [
        { href: '/', label: 'Overview', icon: Home },
        { href: '/trends', label: 'Trends', icon: Flame },
        { href: '/upload', label: 'Upload Media', icon: Upload },
        { href: '/insights', label: 'My Insights', icon: BarChart3 },
        ...(isAdmin ? [
            { href: '/users', label: 'User Management', icon: Users },
            { href: '/audit', label: 'Audit Logs', icon: FileText },
        ] : []),
        { href: '/settings', label: 'Settings', icon: Settings },
    ];

    if (!isSidebarOpen) return null;

    return (
        <div className="fixed inset-y-0 left-0 z-50 w-64 bg-card border-r shadow-sm transition-transform duration-300 ease-in-out">
            <div className="h-16 flex items-center px-6 border-b">
                <h2 className="text-xl font-bold text-primary tracking-tight">InstaTrendX</h2>
            </div>

            <div className="flex-1 py-6 px-3 space-y-1">
                {links.map((link) => {
                    const Icon = link.icon;
                    // Exact match for root, partial for others
                    const isActive = link.href === '/'
                        ? location.pathname === '/'
                        : location.pathname.startsWith(link.href);

                    return (
                        <Link
                            key={link.href}
                            to={link.href}
                            className={cn(
                                "flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <Icon className="w-5 h-5 mr-3" />
                            {link.label}
                        </Link>
                    );
                })}
            </div>

            <div className="p-4 border-t">
                <button
                    onClick={() => logout()}
                    className="flex w-full items-center px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
