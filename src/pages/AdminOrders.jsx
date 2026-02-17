import { Clock, MapPin, Phone, User } from 'lucide-react';
import { Card, Badge } from '../components/ui';
import { useData } from '../context/DataContext';

const STATUS_OPTIONS = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered'];

export default function AdminOrders() {
    const { orders, updateOrderStatus } = useData();

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'pending': return 'warning';
            case 'preparing': return 'primary';
            case 'out for delivery': return 'secondary'; // using secondary for variety
            case 'delivered': return 'success';
            default: return 'default';
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Live Orders</h1>

            <div className="space-y-4">
                {orders.map((order) => (
                    <Card key={order.id} className="flex flex-col gap-4">
                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-4">
                            <div className="flex items-center gap-3">
                                <h3 className="font-bold text-lg text-gray-900">{order.id}</h3>
                                <Badge variant={getStatusColor(order.status)}>{order.status}</Badge>
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {new Date(order.timestamp).toLocaleString()}
                                </span>
                            </div>
                            <select
                                value={order.status}
                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                className="p-2 rounded-lg border border-gray-200 bg-white text-sm font-medium focus:ring-2 focus:ring-orange-500 outline-none"
                            >
                                {STATUS_OPTIONS.map(status => (
                                    <option key={status} value={status}>{status}</option>
                                ))}
                            </select>
                        </div>

                        {/* Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Customer Details</h4>
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
                                        <User className="w-4 h-4 text-gray-400" /> {order.customerName}
                                    </p>
                                    {order.phone && (
                                        <p className="text-sm text-gray-600 flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-gray-400" /> {order.phone}
                                        </p>
                                    )}
                                    {order.address && (
                                        <p className="text-sm text-gray-600 flex items-start gap-2">
                                            <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" /> {order.address}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Order Summary</h4>
                                <div className="space-y-2 mb-3">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span className="text-gray-600">{item.quantity}x {item.name}</span>
                                            <span className="font-medium">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex justify-between border-t border-gray-100 pt-3">
                                    <span className="font-bold text-gray-900">Total Amount</span>
                                    <div className="text-right">
                                        <span className="block text-xl font-bold text-orange-600">₹{order.total}</span>
                                        <span className="text-[10px] text-gray-400 uppercase">Cash on Delivery</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
