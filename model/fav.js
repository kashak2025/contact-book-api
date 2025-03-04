let mongoose = require("mongoose");
let Schema = mongoose.Schema;

// let userId = require('../users/user')
// let id = userId._id
let FavSchema = new Schema({
  contactId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "contact",
  },
});

let FAV = mongoose.model("fav", FavSchema);

module.exports = FAV;
