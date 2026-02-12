
export const MOCK_PRODUCTS = [
    {
        id: "prod_1",
        name: "Classic Sitar - Teak Wood",
        description: "Handcrafted sitar made from seasoned teak wood, delivering rich tonal quality for professionals.",
        price: "25000",
        imageUrl: "https://images.unsplash.com/photo-1517596879815-3bd41ae20399?q=80&w=2070&auto=format&fit=crop",
        category: "Instruments",
        stock: 5,
        artist: { user: { name: "Ravi Shankar" } }
    },
    {
        id: "prod_2",
        name: "Bharatanatyam Costume set",
        description: "Complete set of silk costume for Bharatanatyam performance, includes jewelry and makeup kit.",
        price: "4500",
        imageUrl: "https://images.unsplash.com/photo-1621873193233-6685088c2262?q=80&w=2070&auto=format&fit=crop",
        category: "Costumes",
        stock: 12,
        artist: { user: { name: "Meenakshi Institute" } }
    },
    {
        id: "prod_3",
        name: "Professional Tabla Pair",
        description: "High-quality Dayan and Bayan setup, perfect for concert performances. Includes padded covers.",
        price: "15000",
        imageUrl: "https://images.unsplash.com/photo-1629731613587-8d074b787cc8?q=80&w=2070&auto=format&fit=crop",
        category: "Instruments",
        stock: 8,
        artist: { user: { name: "Zakir Hussain" } }
    },
    {
        id: "prod_4",
        name: "Kathak Ghungroo (100 bells)",
        description: "Authentic brass ghungroos strung on cotton cord, ideal for Kathak dancers.",
        price: "1200",
        imageUrl: "https://m.media-amazon.com/images/I/71u+q+sQ+XL._AC_UF1000,1000_QL80_.jpg",
        category: "Accessories",
        stock: 25,
        artist: { user: { name: "Birju Maharaj" } }
    },
    {
        id: "prod_5",
        name: "Classical Vocal Training DVD",
        description: "Comprehensive video course on Hindustani Classical vocal techniques by master vocalists.",
        price: "999",
        imageUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?q=80&w=2070&auto=format&fit=crop",
        category: "Books/Media",
        stock: 50,
        artist: { user: { name: "Gandharva Mahavidyalaya" } }
    }
];

export const MOCK_ARTISTS = [
    {
        id: "art_1",
        name: "Anjali Sharma",
        email: "anjali.sharma@example.com",
        image: "/dance.png",
        rating: 4.8,
        artistProfile: {
            artForm: "Bharatanatyam",
            bio: "Classical dancer with over 10 years of experience performing across India.",
            experience: 10,
            pricePerHour: "3000",
            location: "Chennai",
            isVerified: false
        }
    },
    {
        id: "art_2",
        name: "Vikram Singh",
        email: "vikram.singh@example.com",
        image: "/hero-bg.png", // Using existing asset as placeholder
        rating: 4.5,
        artistProfile: {
            artForm: "Hindustani Vocal",
            bio: "Disciple of Pt. Jasraj, specializing in Khayal style.",
            experience: 15,
            pricePerHour: "5000",
            location: "Mumbai",
            isVerified: false
        }
    },
    {
        id: "art_3",
        name: "Sneha Reddy",
        email: "sneha.reddy@example.com",
        image: "/dance.png",
        rating: 5.0,
        artistProfile: {
            artForm: "Kuchipudi",
            bio: "Passionate Kuchipudi dancer and teacher.",
            experience: 5,
            pricePerHour: "2000",
            location: "Hyderabad",
            isVerified: true
        }
    }
];

export const MOCK_BOOKINGS = [
    {
        id: "book_1",
        seeker: { name: "Rahul Verma", email: "rahul@example.com" },
        artist: { user: { name: "Anjali Sharma" }, artForm: "Bharatanatyam" },
        startDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        endDate: new Date(Date.now() + 90000000).toISOString(),
        status: "PENDING",
        totalPrice: "6000"
    },
    {
        id: "book_2",
        seeker: { name: "Deepa Gupta", email: "deepa@example.com" },
        artist: { user: { name: "Vikram Singh" }, artForm: "Hindustani Vocal" },
        startDate: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        endDate: new Date(Date.now() - 169200000).toISOString(),
        status: "COMPLETED",
        totalPrice: "10000"
    },
    {
        id: "book_3",
        seeker: { name: "Amit Kumar", email: "amit@example.com" },
        artist: { user: { name: "Sneha Reddy" }, artForm: "Kuchipudi" },
        startDate: new Date(Date.now() + 604800000).toISOString(), // Next week
        endDate: new Date(Date.now() + 608400000).toISOString(),
        status: "ACCEPTED",
        totalPrice: "4000"
    }
];
