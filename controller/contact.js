let CONTACT = require("../model/contact");

exports.contactCreate = async function (req, res, next) {
  try {
    let contactData = await CONTACT.create(req.body);
    res.status(201).json({
      status: "sucess",
      message: "Contact Created Sucessfully",
      data: contactData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.contactFetchAllandsearch = async function (req, res, next) {
  try {
    console.log("req",req.query.search);
    let userData;

    if (req.query.search) {
      userData = await CONTACT.find({
          $or: [
            { firstname: { $regex: req.query.search, $options: "i" } },
            { lastname: { $regex: req.query.search, $options: "i" } },
            { contact: { $regex: req.query.search, $options: "i" } },
            { email: { $regex: req.query.search, $options: "i" } },
            { password: { $regex: req.query.search, $options: "i" } },
          ]
      }).populate("userId")

    } else {
      userData = await CONTACT.find();
    }

      res.status(200).json({
        status: "success",
        message: "Data Found Successfully",
        data: userData,
      });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.contactFindSingle = async function (req, res, next) {
  try {
    let id = req.params.id;
    let contactData = await CONTACT.findById(id);
    // console.log(contactData);

    res.status(200).json({
      status: "success",
      message: "Data Found Successfully",
      data: contactData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.contactDelete = async function (req, res, next) {
  try {
    let id = req.params.id;
    let contactData = await CONTACT.findByIdAndDelete(id);
    // console.log(contactData);

    res.status(200).json({
      status: "success",
      message: "User Deleted Successfully",
      data: contactData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.contactUpdate = async function (req, res, next) {
  try {
    let id = req.params.id;
    let contactData = await CONTACT.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    // console.log(contactData);

    res.status(200).json({
      status: "success",
      message: "User Updated Successfully",
      data: contactData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};
