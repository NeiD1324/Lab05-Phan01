
import Product from '../models/Product.js';
import Supplier from '../models/Supplier.js';

export const list = async (req, res) => {
  const products = await Product.find().populate('supplier').sort({ createdAt: -1 });
  res.render('products/index', { products });
};

export const renderNew = async (req, res) => {
  const suppliers = await Supplier.find().sort({ name: 1 });
  res.render('products/new', { suppliers });
};

export const create = async (req, res) => {
  try {
    const { name, price, quantity, supplier } = req.body;
    await Product.create({ name, price, quantity, supplier });
    res.redirect('/products');
  } catch (err) {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.status(400).render('products/new', { suppliers, error: err.message });
  }
};

export const renderEdit = async (req, res) => {
  const prod = await Product.findById(req.params.id);
  if (!prod) return res.redirect('/products');
  const suppliers = await Supplier.find().sort({ name: 1 });
  res.render('products/edit', { product: prod, suppliers });
};

export const update = async (req, res) => {
  try {
    const { name, price, quantity, supplier } = req.body;
    await Product.findByIdAndUpdate(req.params.id, { name, price, quantity, supplier }, { runValidators: true });
    res.redirect('/products');
  } catch (err) {
    const prod = await Product.findById(req.params.id);
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.status(400).render('products/edit', { product: prod, suppliers, error: err.message });
  }
};

export const remove = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
