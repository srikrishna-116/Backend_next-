import user from "../model/user.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import dotenv from "dotenv";
dotenv.config();

export const sinup=async(req,res)=>
{
    try{
        const{name,reg_num,email,Dob,password}=req.body;
        if(!name||!reg_num||!email||!Dob||!password)
        {
        return res.status(400).json({message:"place fill all the field",success:false});
        }
        const exsistinguser=await user.findOne({email});
        const exsistingr=await user.findOne({reg_num});
        if(exsistinguser)
        {
            return res.status(400).json({message:"gmail already exists",success:false});
        }
         if(exsistingr)
        {
            return res.status(400).json({message:"reg_num already exists",success:false});
        }
        const handalpassword=await bcrypt.hash(password,10);
        const user1=new user({
            name,
            reg_num,
            email,
            Dob,
            password: handalpassword

        });
        await user1.save();
        console.log("JWT_SECRET is:", process.env.JWT_SECRET)

        const token=jwt.sign({id:user1._id},process.env.JWT_SECRET,{
            expiresIn:"8d",
        });
        res.cookie("token", token, {
  httpOnly: true,
  secure: false,     
  sameSite: "lax",   
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

    res.status(201).json({
      message: "User registered successfully",
      success: true,
      user: {
        name: user1.name,
        email: user1.email,
      },
      token
    });
    }
    catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
    
}
export const loginUser = async (req, res) => {
  try {
    const {name,email,password} = req.body;

    if (!name||!email || !password) {
      return res
        .status(400)
        .json({ message: "Please fill all the fields", success: false });
    }
    const user1 = await user.findOne({ email,name});
    if (!user1) {
      return res
        .status(400)
        .json({ message: "User does not exist", success: false });
    }

    const isMatch = await bcrypt.compare(password, user1.password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ message: "Invalid credentials", success: false });
    }
    const token = jwt.sign({ id: user1._id }, process.env.JWT_SECRET, {
      expiresIn: "8d",
    });
    res.cookie("token", token, {
  httpOnly: true,
  secure: false,     
  sameSite: "lax",  
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

    res.status(200).json({
      message: "Logged in successfull",
      success: true,
      token,
      user: {
        name: user1.name,
        email: user1.email,
      },
    });
  } catch (error) {
    console.error("Error in loginUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const checkAuth = async (req, res) => {
  try {
    const userId = req.user;

    const user1 = await user.findById(userId).select("-password");
    if (!user1) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }
    res.status(200).json({
  success: true,
  user: user1,
});

  } catch (error) {
    console.error("Error in checkAuth:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "Strict",
    });
    return res.status(200).json({
      message: "Logged out successfully",
      success: true,
    });
  } catch (error) {
    console.error("Error in logout:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

