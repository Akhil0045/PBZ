import React from 'react';
import { useData } from '../../context/DataContext';
import { Card, Badge } from '../../components/ui';
import { Package, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UserOrders() {
    const { orders } = useData(); // In real app, filter by user ID

    // Mock filtering for demo - showing all orders as "My Orders" for now
    const myOrders = orders;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Your Orders {myOrders.length > 0 && `(${myOrders.length})`}</h2>
            </div>

            {myOrders.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <Package size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">No orders yet</h3>
                    <p className="text-gray-500 mt-2">Looks like you haven't ordered anything yet.</p>
                    <Link to="/" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors">
                        Start Ordering
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {myOrders.map((order) => (
                        <Card key={order.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                            <Link to={`/track/${order.id}`} className="block p-4 sm:p-6">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-primary shrink-0">
                                            <Package size={24} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold text-gray-900">Order #{order.id}</h3>
                                                <Badge variant={
                                                    order.status === 'Delivered' ? 'success' :
                                                        order.status === 'Cancelled' ? 'destructive' : 'warning'
                                                }>
                                                    {order.status}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-gray-500 flex items-center gap-1">
                                                <Clock size={14} />
                                                {new Date(order.timestamp).toLocaleString()}
                                            </p>
                                            <div className="mt-2 text-sm text-gray-600">
                                                {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-gray-900">₹{order.total}</div>
                                        <div className="flex items-center justify-end text-primary text-sm font-semibold mt-1 group-hover:translate-x-1 transition-transform">
                                            Track Order <ChevronRight size={16} />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
