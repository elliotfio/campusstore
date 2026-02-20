import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import asyncHandler from 'express-async-handler';

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

const populateCart = async (cartId) => {
  return Cart.findById(cartId).populate('items.product', 'name price stock imageUrl category');
};

export const getCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  const populatedCart = await populateCart(cart._id);
  res.json(populatedCart);
});

export const addItemToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    res.status(400);
    throw new Error('Il faut passer productId');
  }

  const qty = Number(quantity);
  if (qty < 1) {
    res.status(400);
    throw new Error('La quantite doit etre > 0');
  }

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Produit pas trouve');
  }

  const cart = await getOrCreateCart(req.user._id);
  const existingItem = cart.items.find((item) => item.product.toString() === productId);

  if (existingItem) {
    const nextQuantity = existingItem.quantity + qty;
    if (nextQuantity > product.stock) {
      res.status(400);
      throw new Error('Plus assez de stock');
    }
    existingItem.quantity = nextQuantity;
    existingItem.priceSnapshot = product.price;
  } else {
    if (qty > product.stock) {
      res.status(400);
      throw new Error('Plus assez de stock');
    }
    cart.items.push({
      product: product._id,
      quantity: qty,
      priceSnapshot: product.price
    });
  }

  await cart.save();
  const populatedCart = await populateCart(cart._id);
  res.json(populatedCart);
});

export const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const qty = Number(quantity);

  if (!quantity || qty < 1) {
    res.status(400);
    throw new Error('La quantite doit etre > 0');
  }

  const product = await Product.findById(req.params.productId);
  if (!product) {
    res.status(404);
    throw new Error('Produit pas trouve');
  }

  const cart = await getOrCreateCart(req.user._id);
  const item = cart.items.find((entry) => entry.product.toString() === req.params.productId);

  if (!item) {
    res.status(404);
    throw new Error('Ce produit est pas dans ton panier');
  }

  if (qty > product.stock) {
    res.status(400);
    throw new Error('Plus assez de stock');
  }

  item.quantity = qty;
  item.priceSnapshot = product.price;

  await cart.save();
  const populatedCart = await populateCart(cart._id);
  res.json(populatedCart);
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);

  cart.items = cart.items.filter((item) => item.product.toString() !== req.params.productId);

  await cart.save();
  const populatedCart = await populateCart(cart._id);
  res.json(populatedCart);
});

export const clearCart = asyncHandler(async (req, res) => {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  await cart.save();
  const populatedCart = await populateCart(cart._id);
  res.json(populatedCart);
});
