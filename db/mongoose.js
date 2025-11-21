const mongoose = require('mongoose')

mongoose.connect('mongodb+srv://abhishekgwala2005:abhishekgwala23@cluster0.pqaxv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0').then(()=>{
    console.log("Mongoose connected successfully");
    
}).catch((err)=>{
    console.error("No mongoose connect:", err)
})