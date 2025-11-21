const User = require('../models/user')
const jwt = require('jsonwebtoken')
const bcrypt = require("bcryptjs");
const sendmaile = require('../utils/sendmail');
const JWT_SECRET = "Abhishekgwala23"
const crypto = require("crypto");

const SignUp = async (req,res)=>{
    try {
        const {Fullname,email,password} = req.body
        const  existingUser = await User.findOne({email:email})
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password,12)

        const newUser = new User({ Fullname, email, password: hashedPassword });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully", user: newUser, success:true
         });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
        
    }
}


// Login 

const Login = async (req,res)=>{
    try {
        const {email,password} = req.bodyjj
        if(!email || !password){
            res.status(401).send({message:"email or password is required"})
        }

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" })

            const isMatch = await bcrypt.compare(password,user.password)
            if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

            const token = jwt.sign({id:user._id},JWT_SECRET,{expiresIn:'2d'})
            res.status(201).json({ message: "Login successful", token,success:true })

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
        
    }
}


// Forget Password

const generateRandomnumber = () => {
    const randomnumber = Math.floor(Math.random() * 900000) + 100000
    return randomnumber
}

const Frogot_password = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(401).send({ message: "This email does not exist", success: false });
        }

        // Generate OTP
        let otp = generateRandomnumber();
        console.log("Generated OTP:", otp);

        // ✅ Update user with OTP & expiry (2 minutes from now)
        user.otp = otp;
        user.otpexpire = new Date(Date.now() + 2 * 60 * 1000); // 2 minutes expiry
        await user.save();

        // ✅ Send OTP via email
        await sendmaile(
            email,
            "Your OTP Code",
            `<h1>${otp}</h1>`,
            otp.toString()
        );

        return res.status(201).send({ 
            message: "OTP sent successfully", 
            success: true 
        });

    } catch (error) {
        console.error("Error in forgotPassword:", error);
        return res.status(500).send({ message: "Something went wrong", success: false });
    }
};

//   otp_verify
const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        if (!email || !otp) {
            return res.status(401).send({ message: "OTP and email are required", success: false });
        }

        const find_user = await User.findOne({ email: email });

        if (!find_user) {
            return res.status(400).send({ message: "User not found", success: false });
        }

        console.log("Stored OTP:", find_user.otp);
        console.log("Provided OTP:", otp);
        console.log("Expire Time:", find_user.otpexpire);

        // ✅ Fix: Convert to timestamp
        if (find_user.otpexpire.getTime() <= Date.now()) {
            return res.status(401).send({ message: "OTP has expired", success: false });
        }

        // Compare OTPs
        if (String(find_user.otp).trim() !== String(otp).trim()) {
            return res.status(401).send({ message: "Invalid OTP", success: false });
        }

        return res.status(201).send({ message: "OTP verification successful", success: true });

    } catch (error) {
        console.error("Error during OTP verification:", error);
        return res.status(500).send({ message: "An error occurred", success: false });
    }
};
    


// reset_password

const reset_password = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Input validation
        if (!email || !password) {
            return res.status(400).send({ 
                message: "Email and password are required", 
                success: false 
            });
        }

        // 2. Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).send({ 
                message: "User not found", 
                success: false 
            });
        }

        // 3. Check if new password is same as old
        const isSamePassword = await bcrypt.compare(password, user.password);
        if (isSamePassword) {
            return res.status(400).send({ 
                message: "New password cannot be same as old password", 
                success: false 
            });
        }

        // 4. Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // 5. Update password
        const userUpdate = await User.updateOne(
            { email },
            { $set: { password: hashedPassword } }
        );

        // 6. Response handling
        if (userUpdate.modifiedCount === 1) {
            return res.status(200).send({ 
                message: "Password reset successfully", 
                success: true 
            });
        }

        return res.status(400).send({ 
            message: "Password reset failed. Try again.", 
            success: false 
        });

    } catch (error) {
        console.error(error);
        res.status(500).send({ 
            message: "Internal server error", 
            error: error.message, 
            success: false 
        });
    }
};



module.exports = {SignUp,Login, Frogot_password,verifyOTP,reset_password}