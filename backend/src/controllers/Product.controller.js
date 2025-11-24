import Product from '../models/Product.model.js';

// GET /api/products
//Buscafr productos

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    if (!products || products.length === 0) {
      return res.status(404).json({ message: 'no hay productos cargados' });
    }
    return res.json(products);
  } catch (error) {
    console.error('error al obtener los productos: ', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// POST /api/products
// Agregar productos al carrito de compras
export const addProduct = async (req, res) => {  // 👈 OJO ORDEN (req, res)
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    return res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error al guardar el producto: ', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// eliminar producto
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;   // 👈 nombre consistente

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: 'El producto no existe' });
    }

    return res.status(200).json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar el producto: ', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};