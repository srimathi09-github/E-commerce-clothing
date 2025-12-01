import nodemailer from "nodemailer";

const sendOrderEmail = async (order, user) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const htmlContent = `
        <h1>Order Confirmation</h1>
        <p>Your order has been placed successfully.</p>
        <p><b>Order ID:</b> ${order._id}</p>
        <p><b>Date:</b> ${order.orderDate.toDateString()}</p>
        <h3>Items:</h3>
        ${order.items.map(i => `<p>${i.name} (${i.size}) x${i.qty} - ₹${i.price}</p>`).join("")}
        <h2>Total: ₹${order.totalPrice}</h2>
    `;

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: user.email,
        subject: "Order Confirmation",
        html: htmlContent
    });
};

export default sendOrderEmail;
