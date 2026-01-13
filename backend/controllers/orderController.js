// const orderModel = require('../models/orderModel');
// const productModel = require('../models/productModel');

// //Create Order - /api/v1/order 
// exports.createOrder = async (req, res, next) => {
//     const cartItems = req.body;
//     const amount = Number(cartItems.reduce((acc, item) => (acc + item.product.price * item.qty), 0)).toFixed(2);
//     const status = 'pending';
//     const order = await orderModel.create({cartItems, amount, status})

//     // Updating product stock
//     cartItems.forEach(async (item)=> {
//         const product = await productModel.findById(item.product._id);
//         product.stock = product.stock - item.qty;
//         await product.save();
//     })


//     res.json(
//         {
//             success:true,
//             order
//         }
//     )
// }

const orderModel = require('../models/orderModel');
const productModel = require('../models/productModel');

exports.createOrder = async (req, res) => {
  try {
    // ✅ THIS is the correct data from frontend
    const cartItems = req.body.items;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty"
      });
    }

    const amount = Number(
      cartItems.reduce(
        (acc, item) =>
          acc + Number(item.product.price) * Number(item.quantity),
        0
      )
    ).toFixed(2);

    const order = await orderModel.create({
      cartItems,
      amount,
      status: "pending"
    });

    // Update stock safely
    for (const item of cartItems) {
      const product = await productModel.findById(item.product._id);

      if (!product) continue;

      product.stock = product.stock - item.quantity;

      if (product.stock < 0) product.stock = 0;

      await product.save();
    }

    res.status(200).json({
      success: true,
      order
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
