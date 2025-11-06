const express = require('express')
const app = express()
const userRoute = require('./routes/user')
const adminRoute = require('./routes/admin')
const path = require('path')
const { connect } = require('http2')
const connectDB = require('./db/connectDB');
const session = require('express-session');
const nocache = require('nocache')



app.use(nocache())
app.use(session({
    secret:'mydecretKey',
    resave:false,
    saveUnitialized:false,
    cookie:{
        maxAge:1000*60*60*24
    }
}))


//Hds setup
app.set('views',path.join(__dirname,'views'));
app.set('view engine','hbs')
//static assets
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}))
app.use(express.json())


//Routes
app.use('/user',userRoute)
app.use('/admin',adminRoute)

//mongoDB
connectDB();




app.listen(1010,()=>{ 
    console.log('==========================')
    console.log('started http://localhost:1010/admin/login')
    console.log('==========================')

})