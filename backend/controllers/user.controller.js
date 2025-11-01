import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import getDataUri from "../utils/dataUri.js";
import cloudinary from "../utils/cloudinary.js";
import { Blog } from "../models/blog.model.js";


export const register = async (req, res) => {
    try {
        const { firstName, lastName, email,  password } = req.body;
        if (!firstName || !lastName || !email ||  !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            });
        }

        const existingUserByEmail = await User.findOne({ email: email });

        if (existingUserByEmail) {
            return res.status(400).json({ success: false, message: "Email already exists" });
        }

        // const existingUserByUsername = await User.findOne({ userName: userName });

        // if (existingUserByUsername) {
        //     return res.status(400).json({ success: false, message: "Username already exists" });
        // }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        })

        return res.status(201).json({
            success: true,
            message: "Account Created Successfully"
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to register"
        })

    }
}

const JWT_SECRET = process.env.SECRET_KEY || "dev_secret_change_me";

export const login = async(req, res) => {
    try {
        const {email,  password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        let user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Incorrect email or password"
            })
        }
       
        if (user.isBlocked) {
            return res.status(403).json({ success:false, message: "Account is blocked" })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(400).json({ 
                success: false, 
                message: "Invalid Credentials" 
            })
        }
        
        const token = await jwt.sign({userId:user._id, role:user.role}, JWT_SECRET, { expiresIn: '1d' })
        return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: "lax" }).json({
            success:true,
            message:`Welcome back ${user.firstName}`,
            user
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to Login",           
        })
    }
  
}

export const logout = async (_, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "Logged out successfully.",
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}

export const updateProfile = async(req, res) => {
    try {
        const userId= req.id
        const {firstName, lastName, occupation, bio, instagram, facebook, linkedin, github} = req.body;
        const file = req.file;

        const fileUri = getDataUri(file)
        let cloudResponse = await cloudinary.uploader.upload(fileUri)

        const user = await User.findById(userId).select("-password")
        
        if(!user){
            return res.status(404).json({
                message:"User not found",
                success:false
            })
        }

        // updating data
        if(firstName) user.firstName = firstName
        if(lastName) user.lastName = lastName
        if(occupation) user.occupation = occupation
        if(instagram) user.instagram = instagram
        if(facebook) user.facebook = facebook
        if(linkedin) user.linkedin = linkedin
        if(github) user.github = github
        if(bio) user.bio = bio
        if(file) user.photoUrl = cloudResponse.secure_url

        await user.save()
        return res.status(200).json({
            message:"profile updated successfully",
            success:true,
            user
        })
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Failed to update profile"
        })
    }
}

export const getAllUsers = async (req, res) => {
    try {
      const users = await User.find({ isBlocked: false, role: 'user' }).select('-password'); // exclude password field, admins, and blocked users
      res.status(200).json({
        success: true,
        message: "User list fetched successfully",
        total: users.length,
        users
      });
    } catch (error) {
      console.error("Error fetching user list:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch users"
      });
    }
  };

export const adminListUsers = async (req, res) => {
    try {
        const users = await User.find().select("firstName lastName email role isBlocked createdAt");
        const counts = await Blog.aggregate([
            { $group: { _id: "$author", blogCount: { $sum: 1 } } }
        ]);
        const blogCountMap = new Map(counts.map(c => [String(c._id), c.blogCount]));
        const data = users.map(u => ({
            _id: u._id,
            firstName: u.firstName,
            lastName: u.lastName,
            email: u.email,
            role: u.role,
            isBlocked: u.isBlocked,
            blogCount: blogCountMap.get(String(u._id)) || 0,
            createdAt: u.createdAt
        }));
        res.status(200).json({ success:true, users: data });
    } catch (e) {
        console.error(e);
        res.status(500).json({ success:false, message: "Failed to list users" })
    }
}

export const adminGetUserBlogs = async (req, res) => {
    try {
        const { userId } = req.params;
        const blogs = await Blog.find({ author: userId }).populate("author", "firstName lastName email");
        res.status(200).json({ success:true, blogs });
    } catch (e) {
        console.error(e);
        res.status(500).json({ success:false, message: "Failed to get user's blogs" })
    }
}

export const adminDeleteUser = async (req, res) => {
    try {
        const { userId } = req.params;
        if (String(userId) === String(req.id)) {
            return res.status(400).json({ success:false, message: "Cannot delete yourself" })
        }
        const target = await User.findById(userId);
        if (!target) return res.status(404).json({ success:false, message: "User not found" })
        if (target.role === 'admin') {
            return res.status(403).json({ success:false, message: "Cannot delete an admin" })
        }
        await User.findByIdAndDelete(userId);
        await Blog.deleteMany({ author: userId });
        res.status(200).json({ success:true, message: "User and their blogs deleted" })
    } catch (e) {
        console.error(e);
        res.status(500).json({ success:false, message: "Failed to delete user" })
    }
}

export const adminBlockUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const { block } = req.query; // block=true/false
        if (String(userId) === String(req.id)) {
            return res.status(400).json({ success:false, message: "Cannot block yourself" })
        }
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ success:false, message: "User not found" });
        if (user.role === 'admin') {
            return res.status(403).json({ success:false, message: "Cannot block an admin" })
        }
        user.isBlocked = block === 'true';
        await user.save();
        res.status(200).json({ success:true, message: user.isBlocked ? "User blocked" : "User unblocked" })
    } catch (e) {
        console.error(e);
        res.status(500).json({ success:false, message: "Failed to block/unblock user" })
    }
}