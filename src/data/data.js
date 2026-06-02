const mongoose = require('mongoose');


const connectDB = async ()=>{
  try{
    await mongoose.connect(process.env.MONGODBURL);
    console.log("DB Connected")
  }
  catch(err){
    console.error("something went wrong" , err);
    process.exit(1)
  }
}

module.exports = connectDB;