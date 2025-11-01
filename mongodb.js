db.products.insertMany([
    {
        productId: 101,
        name: "iphone 17",
        category: "mobile",
        price: 120000,
        stock: 20,
        brand: "Apple",
        rating: 4.8,
        colors: ["black", "silver", "red"],
        manufactureDate: new Date("2025-10-10")
    },
    {
        productId: 102,
        name: "galaxy",
        category: "mobile",
        price: 9000,
        stock: 100,
        brand: "Samsung",
        rating: 4.5,
        colors: ["blue", "black", "white"],
        manufactureDate: new Date("2025-08-05")
    },

    {
        productId: 103,
        name: "Thinkpad",
        category: "Laptop",
        price: 150000,
        stock: 30,
        brand: "Lenavo",
        rating: 4.7,
        colors: ["black"],
        manufactureDate: new Date("2025-01-20")
    },

    {
        productId: 104,
        name: "MacBook Pro",
        category: "Laptop",
        price: 180000,
        stock: 20,
        brand: "Apple",
        rating: 4.9,
        colors: ["Silver", "Gray"],
        manufactureDate: new Date("2025-06-15")
    },


    {
        productId: 105,
        name: "Sony",
        category: "Headphones",
        price: 36000,
        stock: 70,
        brand: "Sony",
        rating: 4.6,
        colors: ["black", "silver"],
        manufactureDate: new Date("2025-04-10")
    },

    {
        productId: 106,
        name: "Dell Xps",
        category: "Laptop",
        price: 100000,
        stock: 25,
        brand: "Dell",
        rating: 4.6,
        colors: ["silver"],
        manufactureDate: new Date("2025-05-30")
    },

    {
        productId: 107,
        name: "Airpods",
        category: "Headphones",
        price: 25000,
        stock: 100,
        brand: "Apple",
        rating: 4.7,
        colors: ["White"],
        manufactureDate: new Date("2025-10-18")
    }


])