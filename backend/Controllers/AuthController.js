const bcrypt    = require('bcrypt');
const jwt       = require('jsonwebtoken'); 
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


const login = async(req, res) => {
    try{
        const { email,password} = req.body; 
        const User              =  await UserModel.findOne({email});
        let  errorMsg           = 'Authorization Failed, Email Or Password is InCorrect';
        if(!User)
        {
            return res.status(403).json({message : errorMsg, success : false});
        }
        const bVldtPwd  = await bcrypt.compare(password,User.password);
        if(!bVldtPwd)
        {
            return res.status(403)
            .json({
                    message : errorMsg, 
                    success : false
                });
        }
        const jwttoken  = jwt.sign(
                            {email: User.email,_id:User._Id}, 
                            process.env.JWT_SECRET, 
                            {expiresIn : '24h'}
                        );
        return res.status(200).json({ message : "Login SuccessFully", success : false, jwttoken, email, name: User.name});
    }
    catch(err)
    {
        res.status(500).json({message : 'Internal Server Error, Login Failed', success : false})   
    }
}

// Exported Function 
module.exports = {
    signup,
    login
}