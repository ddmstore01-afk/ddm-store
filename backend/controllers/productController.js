const Product = require('../models/Product');

// Get All Products
exports.getAllProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = { isActive: true };

    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(filter).populate('seller', 'name email');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching products', error: error.message });
  }
};

// Get Single Product
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('seller', 'name email');
    
    if (!product) {
      return res.status(404).json({ message: '❌ Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: '❌ Error fetching product', error: error.message });
  }
};

// Create Product (Seller)
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, image, stock } = req.body;

    const product = await Product.create({
      name,
      description,
      price,
      category,
      image,
      stock,
      seller: req.userId
    });

    res.status(201).json({
      message: '✅ Product created successfully',
      product
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error creating product', error: error.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: '❌ Product not found' });
    }

    if (product.seller.toString() !== req.userId) {
      return res.status(403).json({ message: '❌ Not authorized to update this product' });
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({
      message: '✅ Product updated successfully',
      product: updated
    });
  } catch (error) {
    res.status(500).json({ message: '❌ Error updating product', error: error.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: '❌ Product not found' });
    }

    if (product.seller.toString() !== req.userId) {
      return res.status(403).json({ message: '❌ Not authorized to delete this product' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: '✅ Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: '❌ Error deleting product', error: error.message });
  }
};
