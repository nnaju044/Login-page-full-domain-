const userSchema = require("../model/userModel");
const bcrypt = require('bcryptjs')
const saltround = 10;

const registerUser = async (req, res) => {

  try {
    const { email, password } = req.body;
    const user = await userSchema.findOne({ email });

    if (user)
      return res.render("user/register", { message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password,saltround)

    const newUser = new userSchema({
      email,
      password: hashedPassword, 
    });

    await newUser.save();

    res.render("user/login", { message: "User created successfully" });
  } catch (error) {
    res.render("user/login", { message: "Something went wrong.." });
  }
};

const logout = (req,res)=>{
  req.session.user = null;
  res.redirect('/user/login') 
}

const login = async(req,res) =>{
    try{
      console.log(req.body)
       const {email , password} = req.body;
       
       const user = await userSchema.findOne({email})
     
       if(!user) return res.render('user/login',{message: 'User not exist'})

        
        //bcrypt check password
        const isMatch = await bcrypt.compare(password , user.password)
        
        if(!isMatch) return res.render('user/login',{message:'Incorrect Password'})
          req.session.user = true
         
             res.render('user/userHome',{message:'Login successful'})



    }catch(error){
        res.render("user/login",{ message: "Something went wrong.." });
    }
}

const loadRegister = (req,res)=>{
  res.render('user/register')
}

const loadLogin = (req,res)=>{
    res.render('user/login')
}

const loadHome = (req,res)=>{
    
    res.render('user/userHome')
}





module.exports = { registerUser , loadLogin , loadRegister , login ,loadHome , logout};
