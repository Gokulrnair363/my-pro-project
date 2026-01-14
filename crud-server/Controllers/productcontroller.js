import products from '../Model/productSchema.js'
// Create Product
export const createProductController = async (req, res) => {
  const { name, price, quantity, category } = req.body;

  try {
    const existingProduct = await products.findOne({name});

    if (existingProduct) {
      res.status(406).json('Product already exists');
    } else {
      const newProduct = new products(req.body);
      await newProduct.save();
      res.status(200).json(newProduct);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get All Products
export const getallProductController = async (req, res) => {
  const allProducts = await products.find();
  res.status(200).json(allProducts);
};

// Get Single Product by ID 
export const getaProductController = async (req, res) => {
  const id = req.params.id
  try {
      const product = await products.findById(id);
res.status(200).json(product)
  } catch (error) {
res.status(500).json(error)
  }};

// Update Product
export const updateProductController = async (req, res) => {
  const {name, price, quantity, category} = req.body;
const id=req.params.id

  try {
    const updated = await products.findOneAndUpdate(id,{name, price, quantity, category},{new: true} );
    res.status(200).json(updated);
  } catch (err) {
    res.status(406).json(err);
  }
};
// delete product
export const deleteproductController = async (req, res) => {
const id=req.params.id

  try {
     await products.findByIdAndDelete(id);
    res.status(200).json('deleted succesfully');
  } catch (err) {
    res.status(500).json({error:err.message});
  }
};
