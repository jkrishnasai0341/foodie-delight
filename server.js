const express = require("express");
const cors = require("cors");
const path = require("path");
const mysql = require("mysql2");
const PDFDocument = require("pdfkit");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));


// MYSQL CONNECTION
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "foodiedelight"
});

db.connect((err) => {
    if (err) {
        console.log("❌ Database connection failed");
        console.log(err);
    } else {
        console.log("✅ Connected to MySQL Database");
    }
});


// HOME PAGE
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});


// SAVE ORDER TO DATABASE
app.post("/order", (req, res) => {

    const { name, mobile, item, quantity, price } = req.body;

    const sql = "INSERT INTO orders (name,item,quantity,price,order_date) VALUES (?,?,?,?,CURDATE())";

    db.query(sql, [name, item, quantity, price], (err, result) => {

        if (err) {
            console.log(err);
            res.status(500).json({ error: "Database Error" });
        } else {
            console.log("✅ Order Saved");
            res.json({ message: "Order Received" });
        }

    });

});


// GENERATE PDF BILL
app.post("/generate-bill", (req, res) => {

    const { name, cart } = req.body;

    if (!cart || cart.length === 0) {
        return res.status(400).send("Cart empty");
    }

    // SAVE EACH ITEM TO DATABASE
    cart.forEach(item => {

        const sql = "INSERT INTO orders (name,item,quantity,price,order_date) VALUES (?,?,?,?,CURDATE())";

        db.query(sql, [name, item.name, item.quantity, item.price], (err, result) => {

            if (err) {
                console.log("DB Error:", err);
            }

        });

    });

    // CREATE PDF
    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=bill.pdf");

    doc.pipe(res);

    doc.fontSize(24).text("Foodie Delight", { align: "center" });
    doc.moveDown();

    doc.fontSize(16).text("Customer Name: " + name);
    doc.text("Date: " + new Date().toLocaleString());

    doc.moveDown();
    doc.text("Order Details:");
    doc.moveDown();

    let total = 0;

    cart.forEach(item => {

        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        doc.text(`${item.name}  x ${item.quantity}  = ₹${itemTotal}`);

    });

    doc.moveDown();
    doc.fontSize(18).text("Total Amount: ₹" + total);

    doc.moveDown();
    doc.text("Thank you for visiting Foodie Delight!");

    doc.end();

});

// START SERVER
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});