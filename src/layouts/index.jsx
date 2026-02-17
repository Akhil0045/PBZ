import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { Footer } from '../components/layout/Footer';
import { CartDrawer } from '../components/cart/CartDrawer';
import { CheckoutModal } from '../components/cart/CheckoutModal';
import { BottomNav } from '../components/layout/BottomNav';
import { Toast } from '../components/ui/Toast';

export function UserLayout() {
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 font-sans pb-20 md:pb-0">
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 py-6">
                <Outlet />
            </main>
            <Footer />

            <CartDrawer onCheckout={() => setIsCheckoutOpen(true)} />
            <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
            <BottomNav />
            <Toast />
        </div>
    );
}

export function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-100 font-sans flex flex-col md:flex-row text-gray-900">
            {/* Mobile Header */}
            <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-30">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center font-bold text-white">P</div>
                    <span className="font-bold">PBZ Admin</span>
                </div>
                <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="6" x2="20" y2="6" /><line x1="4" y1="18" x2="20" y2="18" /></svg>
                </button>
            </div>

            {/* Desktop Sidebar */}
            <Sidebar className="hidden md:flex" />

            {/* Mobile Sidebar Drawer */}
            {isSidebarOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
                    <Sidebar className="absolute top-0 bottom-0 left-0 w-3/4 max-w-xs shadow-2xl" onClose={() => setIsSidebarOpen(false)} />
                </div>
            )}

            <main className="flex-1 p-4 md:p-8 overflow-y-auto h-[calc(100vh-65px)] md:h-screen">
                <Outlet />
            </main>
        </div>
    );
}
