let mongoose = require("mongoose");
let Schema = mongoose.Schema;

let ContactSchema = new Schema({
  contactno: {
    type: String,
    unique: true,
    require: true,
  },
  firstname: {
    type: String,
    require: true,
  },
  lastname: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    unique: true,
    require: true,
  },
  password: {
    type: String,
    require: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
});

let CONTACT = mongoose.model("contact", ContactSchema);

module.exports = CONTACT;
