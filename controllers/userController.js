const userModel = require("../models/userModels");
const bcrypt = require("bcryptjs");
const JWT = require("jsonwebtoken");

const registerController = async (req, res) => {
    try {

    
        const { username, email, password } = req.body || {};

        if (!username || !email || !password) {
            return res.status(400).send({
                success: false,
                message: "all fields are required",
            });
        }

        // check existing user
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).send({
                success: false,
                message: "user already exists",
            });
        }

        // hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // save user
        const newUser = new userModel({
            username,
            email,
            password: hashedPassword,
        });

        await newUser.save();

        return res.status(201).send({
            success: true,
            message: "user registered successfully",
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: "register api error",
            error: error.message, 
        });
    }
};





const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        // find user
        const user = await userModel.findOne({ email });

        // validation
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "user not found",
            });
        }

        // matched password
        const isMatched = await bcrypt.compare(password, user.password);
        if(!isMatched){
            return res.status(401).send({
                success: false,
                message: "invalid credentials",
            })
        }
        
        const token = await JWT.sign({id:user._id}, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });

    

        res.status(200).send({
            success: true,
            message: "login successfully",
            token,
            user,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "login api error",
            error,
        });
    }
};






module.exports = { registerController, loginController };