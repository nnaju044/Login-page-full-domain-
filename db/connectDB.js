const mongoose = require('mongoose')

const connectDB = async () =>{
    try{
        const conct = await mongoose.connect(`mongodb://localhost:27017/userAuth`,{});
        console.log(`MongoDB connected:${conct.connection.host}`);
    }catch(error){
        console.log(error);
        process.exit(1);
    }
};
module.exports = connectDB

// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     const conct = await mongoose.connect('mongodb://localhost:27017/userAuth', {});
//     console.log(`MongoDB connected: ${conct.connection.host}`);
//   } catch (error) {
//     console.log(error);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;
