// ========================================
// PRODUCT DATA - Sample E-Commerce Products
// ========================================

const PRODUCTS = [
    {
        id: 1,
        name: "Premium Lycra Shirt",
        category: "Men's Fashion",
        price: 899,
        originalPrice: 1499,
        discount: 40,
        image: "./assets/images/men/men-fashion.jpg",
        images: [
            "./assets/images/men/men-fashion.jpg",
            "./assets/images/men/men-fashion.jpg"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Black", "White", "Blue", "Gray"],
        description: "Crafted from premium Lycra for extreme comfort and stretch. Perfect for casual outings and office wear.",
        features: [
            "100% Premium Lycra Fabric",
            "Breathable and Stretchable",
            "Machine Washable",
            "Wrinkle Resistant"
        ],
        stock: 15,
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        name: "Floral Summer Dress",
        category: "Women's Fashion",
        price: 1299,
        originalPrice: 2199,
        discount: 41,
        image: "./assets/images/women/women-fashion.jpg",
        images: [
            "./assets/images/women/women-fashion.jpg",
            "./assets/images/women/women-fashion.jpg"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["Floral Pink", "Floral Blue", "White"],
        description: "Beautiful floral dress perfect for summer outings and parties.",
        features: [
            "Premium Cotton Blend",
            "Floral Print",
            "Comfortable Fit",
            "Hand Wash Recommended"
        ],
        stock: 8,
        rating: 4.7,
        reviews: 95
    },
    {
        id: 3,
        name: "Kids Casual Tee",
        category: "Kids Collection",
        price: 499,
        originalPrice: 799,
        discount: 38,
        image: "./assets/images/kids/kids-fashion.png",
        images: [
            "./assets/images/kids/kids-fashion.png",
            "./assets/images/kids/kids-fashion.png"
        ],
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
        colors: ["Red", "Blue", "Yellow", "Green"],
        description: "Soft and comfortable casual tee for kids. Perfect for daily wear.",
        features: [
            "100% Cotton",
            "Soft Fabric",
            "Colorfast",
            "Machine Washable"
        ],
        stock: 25,
        rating: 4.3,
        reviews: 67
    },
    {
        id: 4,
        name: "Lycra Formal Pant",
        category: "Men's Fashion",
        price: 366,
        originalPrice: 499,
        discount: 20,
        image: "./assets/images/men/men-fashion.jpg",
        images: [
            "./assets/images/men/men-fashion.jpg",
            "./assets/images/men/men-fashion.jpg"
        ],
        sizes: ["28", "30", "32", "34", "36"],
        colors: ["Black", "Navy", "Charcoal", "Brown"],
        description: "Formal lycra pants with perfect fit and comfort for office wear.",
        features: [
            "Stretchable Lycra",
            "Formal Look",
            "Anti-Wrinkle",
            "Multiple Pockets"
        ],
        stock: 12,
        rating: 4.4,
        reviews: 156
    },
    {
        id: 5,
        name: "Women's Premium Tee",
        category: "Women's Fashion",
        price: 249,
        originalPrice: 499,
        discount: 50,
        image: "./assets/images/women/women-fashion.jpg",
        images: [
            "./assets/images/women/women-fashion.jpg",
            "./assets/images/women/women-fashion.jpg"
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["White", "Black", "Pink", "Lavender"],
        description: "Premium quality t-shirt for women. Comfortable and stylish.",
        features: [
            "Premium Cotton",
            "Breathable Fabric",
            "Perfect Fit",
            "Long Lasting"
        ],
        stock: 20,
        rating: 4.6,
        reviews: 203
    },
    {
        id: 6,
        name: "Classic Denim Jacket",
        category: "Men's Fashion",
        price: 1899,
        originalPrice: 3499,
        discount: 46,
        image: "./assets/images/men/men-fashion.jpg",
        images: [
            "./assets/images/men/men-fashion.jpg",
            "./assets/images/men/men-fashion.jpg"
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Blue Denim", "Black Denim"],
        description: "Classic denim jacket with modern fit. A wardrobe essential.",
        features: [
            "100% Denim",
            "Durable",
            "Classic Fit",
            "Multiple Pockets"
        ],
        stock: 6,
        rating: 4.8,
        reviews: 89
    },
    {
        id: 7,
        name: "Ethnic Kurta Set",
        category: "Women's Fashion",
        price: 1599,
        originalPrice: 2999,
        discount: 47,
        image: "./assets/images/women/women-fashion.jpg",
        images: [
            "./assets/images/women/women-fashion.jpg",
            "./assets/images/women/women-fashion.jpg"
        ],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Red", "Blue", "Green", "Yellow"],
        description: "Beautiful ethnic kurta set perfect for festivals and celebrations.",
        features: [
            "Cotton Blend",
            "Ethnic Design",
            "Comfortable",
            "Hand Wash"
        ],
        stock: 10,
        rating: 4.7,
        reviews: 142
    },
    {
        id: 8,
        name: "Sports Track Pants",
        category: "Men's Fashion",
        price: 699,
        originalPrice: 1299,
        discount: 46,
        image: "./assets/images/men/men-fashion.jpg",
        images: [
            "./assets/images/men/men-fashion.jpg",
            "./assets/images/men/men-fashion.jpg"
        ],
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Black", "Navy", "Gray"],
        description: "Comfortable sports track pants for workouts and casual wear.",
        features: [
            "Polyester Blend",
            "Elastic Waistband",
            "Side Pockets",
            "Quick Dry"
        ],
        stock: 18,
        rating: 4.5,
        reviews: 178
    },
    // --- EXPANDED ITEMS ---
    {
        id: 9,
        name: "Lycra Slim Fit Shirt",
        category: "Men's Fashion",
        price: 949,
        originalPrice: 1599,
        discount: 40,
        image: "./assets/images/men/men-fashion.jpg",
        images: ["./assets/images/men/men-fashion.jpg"],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Navy", "Maroon", "Black"],
        description: "Slim fit shirt made from stretchable lycra. Modern look for modern men.",
        features: ["Slim Fit", "Stretch Fabric", "Machine Wash"],
        stock: 22,
        rating: 4.4,
        reviews: 45
    },
    {
        id: 10,
        name: "Designer Floral Top",
        category: "Women's Fashion",
        price: 899,
        originalPrice: 1499,
        discount: 40,
        image: "./assets/images/women/women-fashion.jpg",
        images: ["./assets/images/women/women-fashion.jpg"],
        sizes: ["S", "M", "L"],
        colors: ["Multi-color"],
        description: "Trendy floral top that pairs well with jeans or skirts.",
        features: ["Soft Fabric", "Vibrant Colors", "Easy Care"],
        stock: 14,
        rating: 4.6,
        reviews: 78
    },
    {
        id: 11,
        name: "Kids Printed Hoodie",
        category: "Kids Collection",
        price: 799,
        originalPrice: 1299,
        discount: 38,
        image: "./assets/images/kids/kids-fashion.png",
        images: ["./assets/images/kids/kids-fashion.png"],
        sizes: ["5-6Y", "7-8Y", "9-10Y"],
        colors: ["Orange", "Grey"],
        description: "Warm and cozy hoodie with fun prints for kids.",
        features: ["Fleece Lined", "Hooded", "Kangaroo Pocket"],
        stock: 30,
        rating: 4.8,
        reviews: 56
    },
    {
        id: 12,
        name: "Casual Chinos",
        category: "Men's Fashion",
        price: 1199,
        originalPrice: 1999,
        discount: 40,
        image: "./assets/images/men/men-fashion.jpg",
        images: ["./assets/images/men/men-fashion.jpg"],
        sizes: ["30", "32", "34", "36"],
        colors: ["Beige", "Olive", "Navy"],
        description: "Smart casual chinos that are perfect for any occasion.",
        features: ["Cotton Twill", "Comfort Fit", "4 Pockets"],
        stock: 16,
        rating: 4.3,
        reviews: 92
    },
    {
        id: 13,
        name: "Women's Maxi Dress",
        category: "Women's Fashion",
        price: 1899,
        originalPrice: 2999,
        discount: 37,
        image: "./assets/images/women/women-fashion.jpg",
        images: ["./assets/images/women/women-fashion.jpg"],
        sizes: ["M", "L", "XL"],
        colors: ["Teal", "Coral"],
        description: "Elegant maxi dress for evening parties and events.",
        features: ["Flowy Fabric", "Floor Length", "Elegant Design"],
        stock: 5,
        rating: 4.9,
        reviews: 41
    },
    {
        id: 14,
        name: "Men's Polo T-Shirt",
        category: "Men's Fashion",
        price: 599,
        originalPrice: 999,
        discount: 40,
        image: "./assets/images/men/men-fashion.jpg",
        images: ["./assets/images/men/men-fashion.jpg"],
        sizes: ["M", "L", "XL", "XXL"],
        colors: ["Red", "White", "Navy", "Black"],
        description: "Classic polo t-shirt made from breathable cotton pique.",
        features: ["100% Cotton", "Ribbed Collar", "Regular Fit"],
        stock: 50,
        rating: 4.5,
        reviews: 310
    },
    {
        id: 15,
        name: "Kids Denim Yeans",
        category: "Kids Collection",
        price: 899,
        originalPrice: 1499,
        discount: 40,
        image: "./assets/images/kids/kids-fashion.png",
        images: ["./assets/images/kids/kids-fashion.png"],
        sizes: ["4-5Y", "6-7Y"],
        colors: ["Blue"],
        description: "Durable denim jeans for active kids.",
        features: ["Stretch Denim", "Adjustable Waist", "Durable"],
        stock: 20,
        rating: 4.4,
        reviews: 34
    }
];

// Categories
const CATEGORIES = [
    {
        id: 1,
        name: "Men's Fashion",
        slug: "mens-fashion",
        image: "./assets/images/men/men-fashion.jpg",
        count: 245
    },
    {
        id: 2,
        name: "Women's Fashion",
        slug: "womens-fashion",
        image: "./assets/images/women/women-fashion.jpg",
        count: 312
    },
    {
        id: 3,
        name: "Kids Collection",
        slug: "kids-collection",
        image: "./assets/images/kids/kids-fashion.png",
        count: 156
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PRODUCTS, CATEGORIES };
} else {
    window.PRODUCTS = PRODUCTS;
    window.CATEGORIES = CATEGORIES;
    console.log('PRODUCTS loaded:', PRODUCTS.length);
}
