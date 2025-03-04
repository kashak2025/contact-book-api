let mongoose = require("mongoose")
let Schema = mongoose.Schema

let userSchema = new Schema({
    
    firstname: {
        type: String,
        require: true
    },
    lastname: {
        type: String,
        require: true
    },
    contact: {
        type: Number,
        unique: true,
        require: true
    },
    email: {
        type: String,
        unique: true,
        require: true
    },
    password:{
        type: String,
        require: true
    },
})

let USER = mongoose.model("user",userSchema)

module.exports = USER