const bcrypt    = require('bcrypt');
const UserModel = require("../Modules/User");

const signup = async(req, res) => {
    try{
        const {name, email,password} = req.body; 
        const EmailExist =  await UserModel.findOne({email});
        if(EmailExist)
        {
            return res.status(409)
            .json({message : 'User is Already Exist, You Cannot Login', success : false})
        }
        const user = new UserModel( {name, email,password});
        user.password = await bcrypt.hash(password, 10); 
        await user.save();
        res.status(201)
            .json({message : 'Sign Up SuccessFully', success : true})

    }catch(err){
            res.status(500)
            .json({message : 'Internal Server Error', success : false})    
    }

}

module.exports = {
    signup
}