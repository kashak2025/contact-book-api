let ADMIN = require("../model/admin");

exports.adminSignin = async function (req, res, next) {
  try {
    let AdminData = await ADMIN.create(req.body);
    res.status(201).json({
      status: "sucess",
      message: "User Signup Sucessfully",
      data: AdminData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
  res.render("index");
};

exports.adminLogin = async function (req, res, next) {
  try {
    let AdminData = await ADMIN.findOne({ email: req.body.email });
    if (!AdminData) {
      throw new Error("User Not Found");
    }
    if (AdminData.password !== req.body.password) {
      throw new Error("Password Invalid");
    }
    res.status(201).json({
      status: "sucess",
      message: "User Login Sucessfully",
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
  res.render("index");
};
