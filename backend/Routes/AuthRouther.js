const { signValidation, loginValidation } = require('../Middleware/AuthValidation');
const {signup, login}           = require('../Controllers/AuthController');
  
const router = require('express').Router();

 
router.post('/signup', signValidation, signup);

router.post('/login',  loginValidation, login);

module.exports = router; 