import { useState } from 'react';
import { Plus, Trash2, Search, Filter, Edit2, MoreHorizontal, X, Camera } from 'lucide-react';
import { Button, Card, Badge } from '../components/ui';
import { useData } from '../context/DataContext';

export default function AdminMenu() {
    const { menu, addMenuItem, deleteMenuItem, updateMenuItem, toggleStock } = useData();
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [newItem, setNewItem] = useState({ name: '', price: '', category: 'pizza', description: '' });
    const [filter, setFilter] = useState('all');

    const filteredMenu = filter === 'all' ? menu : menu.filter(m => m.category === filter);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingId) {
            updateMenuItem(editingId, {
                ...newItem,
                price: Number(newItem.price)
            });
            setEditingId(null);
        } else {
            addMenuItem({
                ...newItem,
                price: Number(newItem.price),
                image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=60',
                inStock: true,
                popular: false,
                isVegetarian: true
            });
        }
        setIsAdding(false);
        setNewItem({ name: '', price: '', category: 'pizza', description: '' });
    };

    const startEdit = (item) => {
        setNewItem({
            name: item.name,
            price: item.price,
            category: item.category,
            description: item.description || ''
        });
        setEditingId(item.id);
        setIsAdding(true);
    };

    const cancelEdit = () => {
        setIsAdding(false);
        setEditingId(null);
        setNewItem({ name: '', price: '', category: 'pizza', description: '' });
    };

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Menu Manager</h1>
                    <p className="text-gray-500 text-sm mt-1">Full control over your digital menu</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative group">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-colors" />
                        <select
                            className="pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-orange-500/20 hover:border-gray-300 transition-all appearance-none cursor-pointer"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="all">All Items</option>
                            <option value="pizza">Pizza</option>
                            <option value="paratha">Paratha</option>
                            <option value="beverage">Beverage</option>
                            <option value="wrap">Wrap</option>
                            <option value="sandwich">Sandwich</option>
                            <option value="garlic bread">Garlic Bread</option>
                            <option value="sides">Sides</option>
                        </select>
                    </div>
                    <Button onClick={() => setIsAdding(!isAdding)} className="shadow-lg shadow-orange-500/20">
                        <Plus className="w-4 h-4 mr-2" /> Add New Item
                    </Button>
                </div>
            </div>

            {/* Add Item Form */}
            {isAdding && (
                <Card className="bg-gray-50 border-orange-100 shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4">
                        <button onClick={cancelEdit} className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-900 shadow-sm">
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="p-2">
                        <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-500">
                                {editingId ? <Edit2 className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            </div>
                            {editingId ? 'Edit Menu Item' : 'Add New Menu Item'}
                        </h2>

                        <div className="flex flex-col md:flex-row gap-6">
                            {/* Image Placeholder */}
                            <div className="w-full md:w-1/4 shrink-0">
                                <div className="aspect-square bg-white rounded-2xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:border-orange-500 hover:text-orange-500 transition-colors group">
                                    <Camera className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                                    <span className="text-xs font-bold">Upload Image</span>
                                </div>
                            </div>

                            <div className="flex-1 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 ">Item Name</label>
                                        <input
                                            placeholder="e.g. Tandoori Chicken Pizza"
                                            className="p-3 rounded-xl border border-gray-200 w-full focus:ring-2 focus:ring-orange-500 outline-none font-semibold text-gray-900"
                                            value={newItem.name}
                                            onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Price (₹)</label>
                                        <input
                                            type="number"
                                            placeholder="0.00"
                                            className="p-3 rounded-xl border border-gray-200 w-full focus:ring-2 focus:ring-orange-500 outline-none font-semibold text-gray-900"
                                            value={newItem.price}
                                            onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Category</label>
                                    <div className="flex gap-2 flex-wrap">
                                        {['pizza', 'paratha', 'beverage', 'wrap', 'sandwich', 'garlic bread', 'sides'].map(cat => (
                                            <button
                                                type="button"
                                                key={cat}
                                                onClick={() => setNewItem({ ...newItem, category: cat })}
                                                className={`px-4 py-2 rounded-xl text-sm font-bold capitalize border-2 transition-all ${newItem.category === cat ? 'border-orange-500 bg-orange-50 text-orange-600' : 'border-transparent bg-white text-gray-500 hover:bg-gray-100'}`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Description</label>
                                    <textarea
                                        rows="3"
                                        placeholder="Describe the ingredients and taste..."
                                        className="p-3 rounded-xl border border-gray-200 w-full focus:ring-2 focus:ring-orange-500 outline-none text-sm resize-none"
                                        value={newItem.description}
                                        onChange={e => setNewItem({ ...newItem, description: e.target.value })}
                                    />
                                </div>

                                <div className="flex justify-end pt-2">
                                    <Button type="submit" className="px-8" size="lg">
                                        {editingId ? 'Update Item' : 'Save Item'}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>
                </Card>
            )}

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 border-b border-gray-100">
                        <tr>
                            <th className="py-4 px-6 font-semibold text-xs text-gray-400 uppercase tracking-wider">Product</th>
                            <th className="py-4 px-6 font-semibold text-xs text-gray-400 uppercase tracking-wider hidden md:table-cell">Category</th>
                            <th className="py-4 px-6 font-semibold text-xs text-gray-400 uppercase tracking-wider">Price</th>
                            <th className="py-4 px-6 font-semibold text-xs text-gray-400 uppercase tracking-wider">Availability</th>
                            <th className="py-4 px-6 font-semibold text-xs text-gray-400 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filteredMenu.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50/80 transition-colors group">
                                <td className="py-4 px-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 overflow-hidden shrink-0 border border-gray-100">
                                            <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                                        </div>
                                        <div>
                                            <div className="font-semibold text-gray-900 text-sm">{item.name}</div>
                                            {item.popular && <span className="text-[10px] text-orange-500 font-bold uppercase tracking-wide">Best Seller</span>}
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 px-6 hidden md:table-cell">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 capitalize">
                                        {item.category}
                                    </span>
                                </td>
                                <td className="py-4 px-6 font-medium text-gray-600 text-sm">₹{item.price}</td>
                                <td className="py-4 px-6">
                                    {/* iOS Style Toggle */}
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={item.inStock}
                                            onChange={() => toggleStock(item.id)}
                                        />
                                        <div className={`
                            w-11 h-6 rounded-full peer peer-focus:ring-2 peer-focus:ring-orange-500/30
                            peer-checked:after:translate-x-full peer-checked:after:border-white 
                            after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
                            after:bg-white after:border-gray-300 after:border after:rounded-full 
                            after:h-5 after:w-5 after:transition-all shadow-inner
                            ${item.inStock ? 'bg-green-500' : 'bg-gray-200'}
                        `}></div>
                                    </label>
                                </td>
                                <td className="py-4 px-6 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-900 transition-colors"
                                            onClick={() => startEdit(item)}
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-colors"
                                            onClick={() => deleteMenuItem(item.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
