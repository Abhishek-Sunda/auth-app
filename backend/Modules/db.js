const mongooose = require('mongoose');  

const mongo_url = process.env.MONGO_CONN;

mongooose.connect(mongo_url)
    .then(()=>{
        console.log('MongoDB Connected Successfully')
    }).catch((err)=>{
         console.log('MongoDB Connection Error :',err)
    })
