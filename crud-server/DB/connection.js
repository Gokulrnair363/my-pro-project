const mongoose=require('mongoose')

const connection_string=process.env.connection_string

mongoose.connect(connection_string).then(()=>{
    console.log('mongodb connected');
    
}).catch((err)=>{
    console.log("mongodb not connected...",err);
    
})

