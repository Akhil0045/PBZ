export const CATEGORIES = [
    { id: 'all', name: 'All' },
    { id: 'pizza', name: 'Pizza' },
    { id: 'paratha', name: 'Paratha' },
    { id: 'sides', name: 'Sides' },
];

export const INITIAL_MENU = [
    {
        id: 1,
        name: 'Margherita Pizza',
        description: 'Classic cheese and tomato sauce with fresh basil leaves.',
        price: 350,
        category: 'pizza',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop&q=80',
        popular: true,
        isVegetarian: true,
        inStock: true,
    },
    {
        id: 2,
        name: 'Paneer Makhani Pizza',
        description: 'Spicy paneer chunks with rich makhani sauce and onions.',
        price: 450,
        category: 'pizza',
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80',
        popular: true,
        isVegetarian: true,
        inStock: true,
    },
    {
        id: 3,
        name: 'Aloo Paratha',
        description: 'Stuffed with spiced potatoes, served with fresh curd and pickle.',
        price: 120,
        category: 'paratha',
        image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=800&auto=format&fit=crop&q=80',
        popular: false,
        isVegetarian: true,
        inStock: true,
    },
    {
        id: 4,
        name: 'Gobi Paratha',
        description: 'Crispy paratha stuffed with spiced cauliflower filling.',
        price: 140,
        category: 'paratha',
        image: 'https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?w=800&auto=format&fit=crop&q=80',
        popular: false,
        isVegetarian: true,
        inStock: true,
    },
    {
        id: 5,
        name: 'Garlic Bread',
        description: 'Buttery roasted garlic bread sticks with herbs.',
        price: 150,
        category: 'sides',
        image: 'https://images.unsplash.com/photo-1619535860434-7f0863f85d6b?w=800&auto=format&fit=crop&q=80',
        popular: false,
        isVegetarian: true,
        inStock: true,
    },
    {
        id: 6,
        name: 'Chicken Pepperoni',
        description: 'Spicy chicken pepperoni with double cheese.',
        price: 550,
        category: 'pizza',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&auto=format&fit=crop&q=80',
        popular: true,
        isVegetarian: false,
        inStock: true,
    },
];

export const INITIAL_ORDERS = [
    {
        id: 'ORD-8921',
        customerName: 'Rahul Kumar',
        items: [
            { id: 1, name: 'Margherita Pizza', quantity: 1, price: 350 },
            { id: 5, name: 'Garlic Bread', quantity: 2, price: 150 },
        ],
        total: 650,
        status: 'New',
        timestamp: new Date().toISOString(),
        address: '123, Palm Grove Heights',
        phone: '+91 99887 76655'
    },
    {
        id: 'ORD-8922',
        customerName: 'Anita Singh',
        items: [
            { id: 2, name: 'Paneer Makhani Pizza', quantity: 1, price: 450 },
        ],
        total: 450,
        status: 'Preparing',
        timestamp: new Date(Date.now() - 1500000).toISOString(),
        address: '45, Lake View Road',
        phone: '+91 91234 56789'
    },
    {
        id: 'ORD-1022',
        customerName: 'Sneha Gupta',
        items: [
            { id: 3, name: 'Aloo Paratha', quantity: 2, price: 120 },
        ],
        total: 240,
        status: 'Ready',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        address: 'B-402, Sunshine Apartments',
        phone: '+91 98765 43210'
    }
];
