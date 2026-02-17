import { TrendingUp, Users, DollarSign, Activity, Package, Clock, Eye } from 'lucide-react';
import { Card, Badge, Button } from '../components/ui';
import { useData } from '../context/DataContext';

export default function AdminDashboard() {
    const { stats, orders, updateOrderStatus } = useData();

    // New Kanban Columns
    const columns = {
        'New': { color: 'bg-yellow-50 text-yellow-700 border-yellow-200', dot: 'bg-yellow-500' },
        'Preparing': { color: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
        'Ready': { color: 'bg-green-50 text-green-700 border-green-200', dot: 'bg-green-500' },
    };

    return (
        <div className='pb-20'>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
                    <p className="text-gray-500 text-sm mt-1">Real-time updates and performance metrics</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="bg-white">Export Report</Button>
                </div>
            </div>

            {/* Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                <StatsCard
                    title="Total Revenue"
                    value={`₹${stats.totalRevenue}`}
                    icon={TrendingUp}
                    trend="up"
                    trendValue="12.5%"
                />
                <StatsCard
                    title="Active Orders"
                    value={stats.pendingOrders}
                    icon={Activity}
                    isLive={true}
                />
                <StatsCard
                    title="Menu Items"
                    value={stats.totalOrders} // Using totalOrders as placeholder for menu items count if needed, or fetch menu.length
                    icon={Package}
                />
                <StatsCard
                    title="Top Seller"
                    value={stats.topSelling}
                    icon={Users}
                    highlight={true}
                />
            </div>

            {/* Kanban Board */}
            <h2 className="text-lg font-bold mb-6 text-gray-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-500" /> Live Order Board
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start h-[calc(100vh-350px)]">
                {Object.entries(columns).map(([status, style]) => (
                    <div key={status} className="flex flex-col h-full bg-gray-100/50 rounded-2xl p-2 border border-gray-200/60">
                        <div className={`p-4 rounded-xl mb-3 flex justify-between items-center bg-white shadow-sm border border-gray-100`}>
                            <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${style.dot} animate-pulse`}></span>
                                <span className="font-bold text-gray-700">{status}</span>
                            </div>
                            <span className="bg-gray-100 px-2.5 py-0.5 rounded-full text-xs font-bold text-gray-600">
                                {orders.filter(o => {
                                    // Match status loosly
                                    if (status === 'Ready') return o.status === 'Ready' || o.status === 'Ready for Pickup/Delivery' || o.status === 'Delivered';
                                    return o.status === status;
                                }).length}
                            </span>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-3 px-1 custom-scrollbar">
                            {orders.filter(o => {
                                if (status === 'Ready') return o.status === 'Ready' || o.status === 'Ready for Pickup/Delivery';
                                return o.status === status;
                            }).map(order => (
                                <Card key={order.id} className="p-4 bg-white shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                    <div className="flex justify-between items-start mb-3">
                                        <div className="flex items-center gap-2">
                                            <span className="font-mono font-bold text-xs text-gray-500">{order.id}</span>
                                            {status === 'New' && (
                                                <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-[10px] uppercase font-bold rounded-full animate-pulse">
                                                    New
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-[10px] text-gray-400 font-medium">
                                            {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>

                                    <div className="mb-4">
                                        <p className="text-sm font-bold text-gray-900">{order.customerName}</p>
                                        <p className="text-xs text-gray-500 mt-1">{order.items.length} items • ₹{order.total}</p>
                                    </div>

                                    <div className="flex items-center gap-2 pt-3 border-t border-gray-50">
                                        <Button size="sm" variant="ghost" className="flex-1 h-8 text-xs text-gray-500 hover:text-gray-900 bg-gray-50 hover:bg-gray-100">
                                            <Eye className="w-3 h-3 mr-1.5" /> Details
                                        </Button>

                                        {/* Quick Actions */}
                                        {status !== 'Ready' && (
                                            <Button
                                                size="sm"
                                                onClick={() => {
                                                    const nextStatus =
                                                        status === 'New' ? 'Preparing' : 'Ready';
                                                    updateOrderStatus(order.id, nextStatus);
                                                }}
                                                className={`${status === 'New' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'} text-white h-8 text-xs px-4 shadow-sm`}
                                            >
                                                {status === 'New' ? 'Accept' : 'Ready'}
                                            </Button>
                                        )}
                                    </div>
                                </Card>
                            ))}
                            {orders.filter(o => {
                                if (status === 'Ready') return o.status === 'Ready';
                                return o.status === status;
                            }).length === 0 && (
                                    <div className="h-full flex flex-col items-center justify-center text-gray-300 py-10 opacity-50">
                                        <Package className="w-8 h-8 mb-2 stroke-1" />
                                        <span className="text-xs">No orders</span>
                                    </div>
                                )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function StatsCard({ title, value, icon: Icon, trend, trendValue, isLive, highlight }) {
    return (
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between group hover:border-orange-100 transition-colors">
            <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1 flex items-center gap-2">
                    {title}
                    {isLive && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                </p>
                <h3 className={`text-2xl font-bold ${highlight ? 'text-orange-500' : 'text-gray-900'}`}>{value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${isLive ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-500 group-hover:bg-orange-50 group-hover:text-orange-500'} transition-colors`}>
                <Icon className="w-6 h-6" />
            </div>
        </div>
    );
}
