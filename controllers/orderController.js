import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import sendOrderEmail from "../utils/sendEmail.js";

export const placeOrder = async (req, res) => {
    const userId = req.user;

    const cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: "Cart empty" });
    }

    const orderItems = cart.items.map(item => ({
        product: item.product._id,
        name: item.product.name,
        size: item.size,
        qty: item.qty,
        price: item.product.price
    }));

    const totalPrice = orderItems.reduce((acc, i) => acc + i.qty * i.price, 0);

    const order = await Order.create({
        user: userId,
        items: orderItems,
        totalPrice
    });

    cart.items = [];
    await cart.save();

    await sendOrderEmail(order, req.userEmail);

    res.json(order);
};
