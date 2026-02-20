import Product from '../models/Product.js';
import asyncHandler from 'express-async-handler';

export const getProducts = asyncHandler(async (req, res) => {
  const { search, category, minPrice, maxPrice, page = 1, limit = 12 } = req.query;

  const filter = {};

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  if (category) {
    filter.category = { $regex: `^${category}$`, $options: 'i' };
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const pageNumber = Math.max(Number(page), 1);
  const limitNumber = Math.max(Number(limit), 1);

  const total = await Product.countDocuments(filter);

  const products = await Product.find(filter)
    .populate('createdBy', 'name role')
    .sort({ createdAt: -1 })
    .skip((pageNumber - 1) * limitNumber)
    .limit(limitNumber);

  res.json({
    items: products,
    pagination: {
      total,
      page: pageNumber,
      limit: limitNumber,
      pages: Math.ceil(total / limitNumber)
    }
  });
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('createdBy', 'name role');

  if (!product) {
    res.status(404);
    throw new Error('Produit pas trouve');
  }

  res.json(product);
});

export const getMyProducts = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { createdBy: req.user._id };
  const products = await Product.find(filter).populate('createdBy', 'name role').sort({ createdAt: -1 });
  res.json(products);
});

export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category, imageUrl } = req.body;

  if (!name || !description || price === undefined || stock === undefined || !category) {
    res.status(400);
    throw new Error('Il manque des champs');
  }

  const product = await Product.create({
    name,
    description,
    price: Number(price),
    stock: Number(stock),
    category,
    imageUrl: imageUrl || '',
    createdBy: req.user._id
  });

  const populatedProduct = await Product.findById(product._id).populate('createdBy', 'name role');

  res.status(201).json(populatedProduct);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Produit pas trouve');
  }

  const canEdit = req.user.role === 'admin' || product.createdBy.toString() === req.user._id.toString();

  if (!canEdit) {
    res.status(403);
    throw new Error('Tu peux pas modifier ce produit');
  }

  const fields = ['name', 'description', 'price', 'stock', 'category', 'imageUrl'];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      if (field === 'price' || field === 'stock') {
        product[field] = Number(req.body[field]);
      } else {
        product[field] = req.body[field];
      }
    }
  });

  await product.save();

  const updatedProduct = await Product.findById(product._id).populate('createdBy', 'name role');

  res.json(updatedProduct);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Produit pas trouve');
  }

  const canDelete = req.user.role === 'admin' || product.createdBy.toString() === req.user._id.toString();

  if (!canDelete) {
    res.status(403);
    throw new Error('Tu peux pas supprimer ce produit');
  }

  await product.deleteOne();
  res.json({ message: 'Produit supprime' });
});
