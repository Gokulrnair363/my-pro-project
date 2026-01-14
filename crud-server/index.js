const express=require('express')
const cors=require('cors')
const router=require('./Routers/Router')
require('dotenv').config()
const productserver=express()
require('./DB/connection')
productserver.use(cors())
// application specific middleware
productserver.use(express.json());
productserver.use('/api',router)

const PORT=process.env.PORT ||5000
productserver.listen(PORT,()=>{
    console.log(`${PORT}successfuly running`);
    
})
productserver.get('/',(req,res)=>{
    res.send("hlo")
})