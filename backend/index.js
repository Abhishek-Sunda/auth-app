const express = require('express');
const app     = express();
require('dotenv').config();
require('./Modules/db');

const PORT = process.env.PORT || 8080;

app.get('/ping',(req,res) =>{
    res.send('ping sucessfully');
});

app.listen(PORT, ()=>{
    console.log(  `Server is running on port ${PORT}`);
});