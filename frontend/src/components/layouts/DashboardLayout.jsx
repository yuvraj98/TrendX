import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/useUIStore';
import { cn } from '@/lib/utils';
import { useEffect } from 'react';

const DashboardLayout = () => {
    const { isAuthenticated } = useAuthStore();
    const { isSidebarOpen } = useUIStore();

    // Basic Route Protection
    if (!isAuthenticated) {
        return <Navigate to="/auth/login" replace />;
    }

    return (
        <div className="min-h-screen bg-background flex">
            <Sidebar />

            <div className={cn(
                "flex-1 flex flex-col transition-all duration-300",
                isSidebarOpen ? "ml-64" : "ml-0"
            )}>
                <Header />

                <main className="flex-1 p-6 overflow-y-auto">
                    <div className="max-w-7xl mx-auto space-y-6">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
