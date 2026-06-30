const mongoose = require("mongoose");

const accountSchema = mongoose.Schema({
    email:String,
    password:String,
    fullname:String


})


const Account = mongoose.model("Account", accountSchema, "accounts")


const create = async(data)=>{
   const account = new Account(data);
    return await account.save();


}


const getByEmail = async(email)=>{
    return await Account.findOne({email});

}


module.exports = {create,getByEmail}