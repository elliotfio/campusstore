import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import asyncHandler from 'express-async-handler';

const calculateTotal = (items) => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

export const createOrderFromCart = asyncHandler(async (req, res) => {
  const { shippingAddress } = req.body;

  if (
    !shippingAddress ||
    !shippingAddress.fullName ||
    !shippingAddress.street ||
    !shippingAddress.city ||
    !shippingAddress.postalCode ||
    !shippingAddress.country
  ) {
    res.status(400);
    throw new Error('Adresse de livraison incomplete');
  }

  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    res.status(400);
    throw new Error('Ton panier est vide');
  }

  const productIds = cart.items.map((item) => item.product._id);
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = new Map(products.map((product) => [product._id.toString(), product]));

  for (const cartItem of cart.items) {
    const product = productMap.get(cartItem.product._id.toString());

    if (!product) {
      res.status(400);
      throw new Error(`Produit indispo: ${cartItem.product.name}`);
    }

    if (product.stock < cartItem.quantity) {
      res.status(400);
      throw new Error(`Stock trop bas pour: ${product.name}`);
    }
  }

  const orderItems = [];

  for (const cartItem of cart.items) {
    const product = productMap.get(cartItem.product._id.toString());
    product.stock -= cartItem.quantity;
    await product.save();

    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: cartItem.quantity
    });
  }

  const totalAmount = calculateTotal(orderItems);

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    totalAmount,
    shippingAddress,
    status: 'pending'
  });

  cart.items = [];
  await cart.save();

  const populatedOrder = await Order.findById(order._id).populate('user', 'name email role');

  res.status(201).json(populatedOrder);
});

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user', 'name email role').sort({ createdAt: -1 });
  res.json(orders);
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowed = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

  if (!allowed.includes(status)) {
    res.status(400);
    throw new Error('Statut invalide');
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Commande pas trouvee');
  }

  order.status = status;
  await order.save();

  const populatedOrder = await Order.findById(order._id).populate('user', 'name email role');

  res.json(populatedOrder);
});
