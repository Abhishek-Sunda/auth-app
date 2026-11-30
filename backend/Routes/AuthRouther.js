const { signValidation } = require('../Middleware/AuthValidation');
const {signup}           = require('../Controllers/AuthController');
  
const router = require('express').Router();

router.post('/login',(req,res) =>{
    res.send('login Sucesses'); 
});


router.post('/signup', signValidation, signup);

module.exports = router; 