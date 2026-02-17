import { LayoutDashboard, ShoppingBag, UtensilsCrossed, Settings, LogOut, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../ui';

const NAV_ITEMS = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: ShoppingBag, label: 'Live Orders', path: '/admin/orders' },
    { icon: UtensilsCrossed, label: 'Menu Manager', path: '/admin/menu' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
];

export function Sidebar({ className, onClose }) {
    const location = useLocation();

    return (
        <div className={cn("w-64 bg-gray-50 h-screen sticky top-0 border-r border-gray-200 flex flex-col p-6", className)}>
            <div className="flex items-center justify-between mb-10 px-2">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-gray-900/20">P</div>
                    <div>
                        <h2 className="font-bold text-lg text-gray-900 leading-none mb-1">PBZ Admin</h2>
                        <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Enterprise</p>
                    </div>
                </div>
                {onClose && (
                    <button onClick={onClose} className="md:hidden p-2 text-gray-400 hover:text-gray-900">
                        <X className="w-6 h-6" />
                    </button>
                )}
            </div>

            <nav className="flex-1 space-y-1">
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={onClose}
                            className={cn(
                                'flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm',
                                isActive
                                    ? 'bg-white text-gray-900 shadow-sm border border-gray-100'
                                    : 'text-gray-500 hover:bg-gray-100/50 hover:text-gray-900'
                            )}
                        >
                            <Icon className={cn("w-5 h-5", isActive ? "text-orange-500" : "text-gray-400")} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <button className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-500 transition-colors mt-auto text-sm font-medium">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
            </button>
        </div>
    );
}
