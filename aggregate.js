// find the avg product price for all the categories 

db.products.aggregate([
    {
        $group: {
            _id: "$category",
            avgPrice: {$avg: "$price"}
        }
    }
])


//find the total stock available per brand 
db.products.aggregate([
    {
        $group: {
            _id: "$brand",
            totalStock: {$sum: "$stock"}
        }
    }
])


//find the most expensive product in each category 
db.products.aggregate([
    {
        $group: {
            _id: "$category",
            maxPrice: {$max: "$price"},
            topProduct: {$first: "$name"}
        }
    }
])

// find number of products per category(count)
db.products.aggregate([
    {
        $group: {
            _id: "$category",
            productCount: {
                $sum : 1
            }
        }
    }
])