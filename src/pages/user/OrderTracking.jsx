import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { Card, Button, Badge } from '../../components/ui';
import { Check, ChevronLeft, MapPin, Phone, ChefHat, Bike, PackageOpen } from 'lucide-react';

const STEPS = [
    { id: 'pending', label: 'Order Placed', icon: PackageOpen },
    { id: 'preparing', label: 'Preparing', icon: ChefHat },
    { id: 'out for delivery', label: 'Out for Delivery', icon: Bike },
    { id: 'delivered', label: 'Delivered', icon: Check }
];

export default function OrderTracking() {
    const { orderId } = useParams();
    const { orders } = useData();
    const [order, setOrder] = useState(null);

    useEffect(() => {
        // Find order from context or fetch from API
        const foundOrder = orders.find(o => o.id === orderId);
        setOrder(foundOrder);
    }, [orderId, orders]);

    if (!order) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center flex-col gap-4">
                <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full"></div>
                <p className="text-gray-500">Loading order details...</p>
            </div>
        );
    }

    const currentStepIndex = STEPS.findIndex(step => step.id === order.status.toLowerCase()) === -1
        ? 0
        : STEPS.findIndex(step => step.id === order.status.toLowerCase());

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <Link to="/orders" className="inline-flex items-center text-gray-500 hover:text-primary transition-colors font-medium">
                <ChevronLeft size={20} className="mr-1" /> Back to Orders
            </Link>

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Track Order</h1>
                    <p className="text-gray-500 mt-1">Order ID: <span className="font-mono text-gray-900">{order.id}</span></p>
                </div>
                <Badge size="lg" variant={order.status === 'Delivered' ? 'success' : 'warning'}>
                    {order.status}
                </Badge>
            </div>

            {/* Progress Tracker */}
            <Card className="p-8">
                <div className="relative">
                    {/* Line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full hidden md:block"></div>

                    {/* Active Line Progress */}
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 rounded-full hidden md:block transition-all duration-1000 ease-in-out"
                        style={{ width: `${(currentStepIndex / (STEPS.length - 1)) * 100}%` }}
                    ></div>

                    <div className="flex flex-col md:flex-row justify-between relative gap-8 md:gap-0">
                        {STEPS.map((step, index) => {
                            const Icon = step.icon;
                            const isActive = index <= currentStepIndex;
                            const isCurrent = index === currentStepIndex;

                            return (
                                <div key={step.id} className="flex md:flex-col items-center gap-4 md:gap-4 relative z-10">
                                    <div className={`
                                        w-12 h-12 rounded-full flex items-center justify-center text-lg border-4 transition-all duration-500
                                        ${isActive ? 'bg-primary border-primary text-white shadow-lg shadow-primary/30' : 'bg-white border-gray-200 text-gray-400'}
                                        ${isCurrent ? 'scale-110' : ''}
                                    `}>
                                        <Icon size={20} />
                                    </div>
                                    <div className="md:text-center">
                                        <h4 className={`font-bold text-sm ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
                                            {step.label}
                                        </h4>
                                        {isCurrent && (
                                            <p className="text-xs text-primary font-medium mt-1 animate-pulse">In Progress</p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Card>

            {/* Order Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="p-6 space-y-4 h-full">
                    <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">Delivery Details</h3>
                    <div className="flex items-start gap-4">
                        <MapPin className="text-gray-400 mt-1" size={20} />
                        <div>
                            <p className="text-sm font-semibold text-gray-900">Home Address</p>
                            <p className="text-sm text-gray-600 mt-1">123, Tasty Street, Food City, FC 45678</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="text-gray-400 mt-1" size={20} />
                        <div>
                            <p className="text-sm font-semibold text-gray-900">Contact Number</p>
                            <p className="text-sm text-gray-600 mt-1">+91 98765 43210</p>
                        </div>
                    </div>
                </Card>

                <Card className="p-6 space-y-4 h-full">
                    <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-3">Order Summary</h3>
                    <div className="space-y-3">
                        {order.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                                <span className="text-gray-600"><span className="font-bold text-gray-900">{item.quantity}x</span> {item.name}</span>
                                <span className="font-medium text-gray-900">₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
                        <span className="font-bold text-gray-900">Total Amount</span>
                        <span className="font-bold text-primary text-lg">₹{order.total}</span>
                    </div>
                </Card>
            </div>
        </div>
    );
}
