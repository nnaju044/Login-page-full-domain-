const adminModel = require('../model/adminModel');
const bcrypt = require('bcrypt');
const userModel = require('../model/userModel')

const loadlogin = (req,res)=>{
    res.render('admin/login')
}

const login = async(req,res)=>{
    try {
        const {email,password} = req.body

        const admin = await adminModel.findOne({email})
        
        
        if(!admin) return res.render('admin/login',{message:'Admin not found'})
            
            const isMatch = await bcrypt.compare(password,admin.password)
            

            if(!isMatch) return res.render('admin/login',{message:'Invalid credentials'})

                req.session.admin = true

                res.redirect('/admin/dashboard')
        
    } catch (error) {
        res.send(error)
    }
}

const loadDashboard = async(req,res)=>{
    try {
        const admin = req.session.admin;
        if(!admin) return res.redirect('/admin/login')

            const user = await userModel.find({});

             console.log("Users found:",user);
            
            res.render('admin/dashboard',{user})

    } catch (error) {
        console.log(" Error loading dashboard:", error);

    res.send("Something went wrong while loading the dashboard");
        
    }
}

const editUser = async(req,res)=>{
    try {
        const {email,password,id} = req.body

        if (!id) {
      return res.status(400).json({ success: false, message: "User ID missing" });
    }
    const hashedPassword = await bcrypt.hash(password,10)
    const user = await userModel.findByIdAndUpdate(
      id, 
      { $set: { email, password:hashedPassword } }, 
      { new: true } 
    ).lean();

     if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
     console.log("User updated:", user);
    res.json({ success: true, message: "User updated successfully", user });

        console.log(user)
        res.json(user)

    } catch (error) {
        console.log(error)
    }
}

const deleteUser = async(req,res)=>{
    try {
        const {id} = req.params

        const user = await userModel.findByIdAndDelete(id)
        if (!user) {
      console.log("User not found");
      return res.status(404).send("User not found");
    }

     console.log("User deleted:", deletedUser.email);
    res.redirect('/admin/dashboard');

    } catch (error) {
        console.log(error)
       res.status(500).send("Internal Server Error");
 
    }
}

const addUser = async(req,res)=>{
    try {
        const {email,password} = req.body
        const hashedPassword = await bcrypt.hash(password,10)

        const newUser = new userModel({
            email,
            password:hashedPassword
        })

        await newUser.save()

        res.redirect('/admin/dashboard')
        
    } catch (error) {
        console.log(error)
    }
}

const logout = async(req,res)=>{
    req.session.admin = null

    res.redirect('/admin/login')
}


module.exports = {loadlogin ,login ,loadDashboard , editUser , deleteUser , addUser , logout}