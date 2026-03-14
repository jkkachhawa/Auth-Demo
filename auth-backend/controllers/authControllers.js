const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res)=>{
    try{
        console.log("body", req.body);
        const {name, email, password} = req.body;
        const existingUser = await User.findOne({email});
        console.log("existingUser", existingUser)
        if(existingUser)
            return res.status(409).json({message: "User already exists."});

        const hashedPassword = await bcrypt.hash(password,10);
        const user = await User.create({
            name,
            email,
            password : hashedPassword
        });
        
        res.status(201).json({message: "User Registered Successfully"});

    }catch(error){
        res.status(501).json({error: error.message});
    }
};

exports.login = async (req, res)=>{
    try{
        const {email, password} = req.body;
        console.log(req.body)
        const user = await User.findOne({email});
        if(!user)
            return res.status(400).json({message: "Your Not registered..."});

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch)
            return res.status(400).json({message: "Your PassWord is not Matched..."});

        const token = jwt.sign({id : user.id,name:user.name, email:user.email},process.env.JWT_SECRET,{expiresIn: "1d"});
        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    }catch(error){
        console.log("error",error)
        res.status(501).json({message: "Sorry, Your code is not working...."});
    }
};