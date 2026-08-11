// state.js
export const state = {
    currentUser: null,
    wardrobe: [
        { id: 1, image: 'assets/images/black_leather_jacket.jpg', category: 'Jacket', color: 'Black', condition: 'Good', material: 'Leather', status: 'In Wardrobe' },
        { id: 2, image: 'assets/images/black_baggy_jeans.jpg', category: 'Jeans', color: 'Charcoal', condition: 'Fair', material: 'Denim', status: 'For Trade' }
    ],
    impact: {
        points: 1240,
        scanned: 12,
        traded: 8,
        upcycled: 3,
        recycled: 1
    },
    activeTrades: [
        { id: 101, item: 'Denim Jacket', user: 'Neha', distance: '1.2 km', status: 'Pending', image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&q=80' },
        { id: 102, item: 'Beige Hoodie', user: 'Arjun', distance: '2.4 km', status: 'Accepted', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80' }
    ],
    localExchange: [
        { id: 201, item: 'Black Oversized T Shirt', user: 'Rohan', distance: '1.2 km', condition: 'Good', material: 'Cotton', points: 120, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=80' },
        { id: 202, item: 'Faded Blue Jeans', user: 'Maya', distance: '2 km', condition: 'Fair', material: 'Denim', points: 240, image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=400&q=80' },
        { id: 203, item: 'Beige Hoodie', user: 'Aisha', distance: '800 m', condition: 'Good', material: 'Cotton', points: 150, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80' }
    ],
    designers: [
        { id: 301, name: 'Maya Studio', distance: '1.3 km', rating: '4.9 (32)', specialities: ['Denim', 'Patchwork', 'Reconstruction'], image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80' }
    ]
};

export const updateState = (key, value) => {
    state[key] = value;
};
