const express=require('express')
const router=express.Router()
const productcontroller=require('../Controllers/productcontroller')
// create
router.post('/create',productcontroller.createProductController)
// getall
router.get('/getall',productcontroller.getallProductController)
// get a product
router.get('/geta/:id',productcontroller.getaProductController)

// update
router.put('/update/:id',productcontroller.updateProductController)
// delete
router.delete('/delete/:id',productcontroller.deleteproductController)


module.exports=router;
 



