
import Supplier from '../models/Supplier.js';

export const list = async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.render('suppliers/index', { suppliers });
};

export const renderNew = (req, res) => {
  res.render('suppliers/new');
};

export const create = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.create({ name, address, phone });
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).render('suppliers/new', { error: err.message });
  }
};

export const renderEdit = async (req, res) => {
  const sup = await Supplier.findById(req.params.id);
  if (!sup) return res.redirect('/suppliers');
  res.render('suppliers/edit', { supplier: sup });
};

export const update = async (req, res) => {
  try {
    const { name, address, phone } = req.body;
    await Supplier.findByIdAndUpdate(req.params.id, { name, address, phone }, { runValidators: true });
    res.redirect('/suppliers');
  } catch (err) {
    const sup = await Supplier.findById(req.params.id);
    res.status(400).render('suppliers/edit', { supplier: sup, error: err.message });
  }
};

export const remove = async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
};
