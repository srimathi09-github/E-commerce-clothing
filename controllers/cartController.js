import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
    const { productId, size, qty } = req.body;
    const userId = req.user;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
        cart = await Cart.create({
            user: userId,
            items: [{ product: productId, size, qty }]
        });
    } else {
        const item = cart.items.find(
            i => i.product.toString() === productId && i.size === size
        );

        if (item) {
            item.qty += qty;
        } else {
            cart.items.push({ product: productId, size, qty });
        }
        await cart.save();
    }

    res.json(cart);
};

export const getCart = async (req, res) => {
    const cart = await Cart.findOne({ user: req.user }).populate("items.product");
    res.json(cart || { items: [] });
};

export const removeFromCart = async (req, res) => {
    const { productId, size } = req.body;

    const cart = await Cart.findOne({ user: req.user });

    cart.items = cart.items.filter(
        item => !(item.product.toString() === productId && item.size === size)
    );

    await cart.save();
    res.json(cart);
};
