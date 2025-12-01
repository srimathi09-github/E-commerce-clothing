import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
    const { search, category, size, minPrice, maxPrice, page = 1, limit = 10 } = req.query;

    let query = {};

    if (search) {
        query.$or = [
            { name: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
        ];
    }

    if (category && category !== "All") query.category = category;
    if (size) query.sizes = size;

    if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = minPrice;
        if (maxPrice) query.price.$lte = maxPrice;
    }

    const products = await Product.find(query)
        .skip((page - 1) * limit)
        .limit(limit);

    res.json(products);
};

export const getProduct = async (req, res) => {
    const product = await Product.findById(req.params.id);
    res.json(product);
};
