// add the new "discountPrice" 10% off 
db.products.aggregate([
    {
        $project: {
            _id: 0, 
            name: 1, 
            price: 1,
            discountPrice: {$subtract: ["$price", {$multiply: ["$price", 0.10]}]}
        }
    }
])

// price  = 130000
// multiply = 130000 * 0.10 = 13000;
// $subtract = 130000 - 13000 = 117000