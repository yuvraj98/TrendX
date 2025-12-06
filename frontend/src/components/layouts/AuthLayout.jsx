import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="min-h-screen grid lg:grid-cols-2 bg-background">
            {/* Left Side: Visual/Branding */}
            <div className="hidden lg:flex flex-col justify-center items-center bg-primary text-primary-foreground p-12">
                <div className="max-w-md space-y-4">
                    <h1 className="text-4xl font-bold tracking-tight">InstaTrendX</h1>
                    <p className="text-lg opacity-90">
                        Unleash the power of AI-driven trend detection and creator analytics.
                        Join thousands of creators growing their audience smartly.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mt-8">
                        <div className="h-32 rounded-lg bg-white/20 backdrop-blur-sm animate-pulse" />
                        <div className="h-32 rounded-lg bg-white/10 backdrop-blur-sm" />
                        <div className="h-32 rounded-lg bg-white/10 backdrop-blur-sm" />
                        <div className="h-32 rounded-lg bg-white/20 backdrop-blur-sm animate-pulse" />
                    </div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="flex items-center justify-center p-8">
                <div className="w-full max-w-sm space-y-6">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
