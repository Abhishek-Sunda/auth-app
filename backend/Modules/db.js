const mongoose = require('mongoose');  
const mongo_url = process.env.MONGO_CONN;

mongoose.connect(mongo_url, {
    family: 6,
    serverSelectionTimeoutMS: 15000
})
.then(() => {
    console.log('MongoDB Connected Successfully')
})
.catch((err) => {
    console.log('MongoDB Connection Error :', err)
})