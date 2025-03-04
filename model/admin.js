let mongoose = require("mongoose")
let Schema = mongoose.Schema

let adminSchema = new Schema({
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

let ADMIN = mongoose.model("admin",adminSchema)

module.exports = ADMIN