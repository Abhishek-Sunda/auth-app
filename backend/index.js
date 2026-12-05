const express = require('express');
const app     = express();
const bodyParser = require('body-parser');
const cors     = require('cors');
const AuthRouther = require('./Routes/AuthRouther');

require('dotenv').config();
require('./Modules/db');


const PORT = process.env.PORT || 8080;

// for Testing Only 
app.get('/ping',(req,res) =>{
    res.send('ping sucessfully');
});

app.use(bodyParser.json()) 
app.use(cors());  // Yaha se hum header/ Ip se base pe restrict bhi kar sakte kki request kaha kaha se aasakti h 

app.use('/auth', AuthRouther); 

app.listen(PORT, ()=>{
    console.log(  `Server is running on port ${PORT}`);
});