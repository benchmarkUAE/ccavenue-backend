const express = require("express");
const cors = require("cors");

const { encrypt } = require("./crypto");
const config = require("./config");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// create order API
app.post("/create-order", (req, res) => {
  try {
    console.log("REQUEST BODY:", req.body);

    const amount = req.body.amount;

    if (!amount) {
      return res.status(400).json({
        error: "Amount is required",
      });
    }

    const orderId = "ORD" + Date.now();

    const data =
      // `merchant_id=${config.merchant_id}&` +
      // `order_id=${orderId}&` +
      // `amount=${amount}&` +
      // `currency=INR&` +
      // `redirect_url=${config.redirect_url}&` +
      // `cancel_url=${config.cancel_url}`;
      `merchant_id=${config.merchant_id}&` +
      `order_id=${orderId}&` +
      `amount=${amount}&` +
      `currency=AED&` +
      `redirect_url=${config.redirect_url}&` +
      `cancel_url=${config.cancel_url}&` +
      `billing_name=Test User&` +
      `billing_email=test@gmail.com&` +
      `billing_tel=0501234567&` +
      `billing_country=UAE`;

    const encRequest = encrypt(data, config.working_key);

    const paymentUrl =
      `https://secure.ccavenue.ae/transaction/transaction.do?command=initiateTransaction` +
      `&encRequest=${encRequest}` +
      `&access_code=${config.access_code}`;

    res.json({
      order_id: orderId,
      payment_url: paymentUrl,
    });
  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// IMPORTANT: allow mobile access
app.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
