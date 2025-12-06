import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import AuthLayout from './components/layouts/AuthLayout'
import DashboardLayout from './components/layouts/DashboardLayout'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import OverviewPage from './pages/dashboard/OverviewPage'
import UserManagementPage from './pages/admin/UserManagementPage'
import SettingsPage from './pages/settings/SettingsPage'
import TrendsPage from './pages/trends/TrendsPage'
import AuditLogsPage from './pages/admin/AuditLogsPage'
import FileUploadPage from './pages/FileUploadPage'
import ProtectedRoute from './components/auth/ProtectedRoute'
import PageTransition from './components/layout/PageTransition'

// Wrapper to enable AnimatePresence on routes
const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                {/* Public Auth Routes */}
                <Route path="/auth" element={<AuthLayout />}>
                    <Route path="login" element={
                        <PageTransition><LoginPage /></PageTransition>
                    } />
                    <Route path="register" element={
                        <PageTransition><RegisterPage /></PageTransition>
                    } />
                </Route>

                {/* Private Dashboard Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<DashboardLayout />}>
                        <Route index element={
                            <PageTransition><OverviewPage /></PageTransition>
                        } />
                        <Route path="trends" element={
                            <PageTransition><TrendsPage /></PageTransition>
                        } />
                        <Route path="upload" element={
                            <PageTransition><FileUploadPage /></PageTransition>
                        } />

                        {/* Admin Only Routes */}
                        <Route element={<ProtectedRoute allowedRoles={['ADMIN', 'SUPER_ADMIN']} />}>
                            <Route path="users" element={
                                <PageTransition><UserManagementPage /></PageTransition>
                            } />
                            <Route path="audit" element={
                                <PageTransition><AuditLogsPage /></PageTransition>
                            } />
                        </Route>

                        <Route path="settings" element={
                            <PageTransition><SettingsPage /></PageTransition>
                        } />
                        <Route path="insights" element={
                            <PageTransition><div className="p-8">Insights Placeholder</div></PageTransition>
                        } />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </AnimatePresence>
    );
};

function App() {
    return (
        <BrowserRouter>
            <AnimatedRoutes />
        </BrowserRouter>
    )
}

export default App
