// find all the products
db.products.find()

//find the products in category "Laptop"
db.products.find(
    {
        category: "Laptop"
    }
)

// find the products price < 30000
db.products.find(
    {
        price: {
            $lt: 30000
        }
    }
)

//find the products with stock >= 70

db.products.find(
    {
        stock: {
            $gte: 30000
        }
    }
)

//find the products of "apple" with rating >=4.7
db.products.find(
    {
        brand: "Apple",
        rating: {$gte: 4.9}
    }
)


//find the products manufactured after 2025-06-01

db.products.find(
    {
        brand: "Apple",
        manufactureDate: {$gt: new Date("2025-06-01")}
    }
)


// find the products with price b/w 50000 and 100000
db.products.find({
    price: {
        $gte: 50000, $lte: 100000
    }
})

// products whose name starts with Del

db.products.find({
    name: {
        $regex: "^Del"
    }
})


//products not from apple 
db.products.find({brand: {$ne: "Apple"}})

//products in category laptop or mobile 
db.products.find({category: {$in: ["Laptop", "Mobile"]}})

//products with rating 4.5 or 4.6
db.products.find({rating: {$in: [4.5, 4.6]}})

//products stock not 100
db.products.find({stock: {$ne: 100}})

//products that are either apple or sumsung
db.products.find({$or: [{brand: "Apple"}, {brand: "samsung"}]})


// projection is allow us to specify which fields should show in the result

// db.collectionName.find(query, projection)

// 1 -> include the field
// 0 -> exculde the field
// _id inclued by defalut which have 0


// show only product name and price

db.products.find({}, {name: 1, price : 1, _id: 0})

// show name, brand and stock

db.products.find({}, {name: 1, brand: 1, stock: 1, _id: 0})

//show all the field except color and manufactureDate date

db.products.find({}, {colors: 0, manufactureDate: 0})

//only name and category for laptops

db.products.find({ category: "Laptop",}, {name: 1, category: 1, _id: 0})

//show only name, price and rating for the products priced > 100000
db.products.find({price: {$gt: 100000}}, {name: 1, price: 1, rating: 1, _id: 0})

// show only name  for the product where stock < 50
db.products.find({stock: {$lt: 50}}, {name: 1, stock: 1,  _id: 0})

// top 2 expensive products of laptop(name and price)
db.products.find(
    {category: "Laptop"},
    {name: 1, price: 1, _id: 0}
).sort({price: -1}).limit(2)

// show only product wher gray is present (name and color)
db.products.find(
    {colors: {$in: ["Gray"]}},
    {name: 1, colors: 1, _id: 0}
)

// show only the first color from the color array

db.products.find(
    {},
    {name: 1, _id: 0, colors: {$slice: 1}}
)



