const PDFDocument = require("pdfkit");
const Order = require("../models/orderModel");

// ================= DOWNLOAD INVOICE =================

const downloadInvoice = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({
                success: false,
                message: "Order not found",
            });

        }

        const doc = new PDFDocument({
            margin: 50,
        });

        res.setHeader(
            "Content-Type",
            "application/pdf"
        );

        res.setHeader(
            "Content-Disposition",
            `attachment; filename=Invoice-${order._id}.pdf`
        );

        doc.pipe(res);

        // ================= HEADER =================

        doc
            .fontSize(24)
            .fillColor("#ff6347")
            .text("Food Delivery", {
                align: "center",
            });

        doc
            .moveDown()
            .fontSize(18)
            .fillColor("black")
            .text("Invoice", {
                align: "center",
            });

        doc.moveDown();

        // ================= ORDER DETAILS =================

        doc.fontSize(12);

        doc.text(`Invoice ID : ${order._id}`);
        doc.text(`Order Date : ${new Date(order.createdAt).toLocaleString()}`);
        doc.text(`Status : ${order.status}`);

        doc.moveDown();

        // ================= CUSTOMER =================

        doc
            .fontSize(16)
            .text("Customer Details");

        doc.moveDown(0.5);

        doc.text(
            `${order.userData.firstName} ${order.userData.lastName}`
        );

        doc.text(order.userData.email);
        doc.text(order.userData.phone);

        doc.text(
            `${order.userData.street}, ${order.userData.city}`
        );

        doc.text(
            `${order.userData.state} - ${order.userData.zipcode}`
        );

        doc.text(order.userData.country);

        doc.moveDown();

        // ================= ITEMS =================

        doc
            .fontSize(16)
            .text("Ordered Items");

        doc.moveDown(0.5);

        order.items.forEach((item) => {

            doc.text(
                `${item.name}  × ${item.quantity}   ₹${item.price}`
            );

        });

        doc.moveDown();

        // ================= TOTAL =================

        doc
            .fontSize(18)
            .fillColor("#ff6347")
            .text(
                `Grand Total : ₹${order.amount}`,
                {
                    align: "right",
                }
            );

        doc.moveDown(2);

        doc
            .fontSize(12)
            .fillColor("gray")
            .text(
                "Thank you for ordering with Food Delivery!",
                {
                    align: "center",
                }
            );

        doc.end();

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    downloadInvoice,
};