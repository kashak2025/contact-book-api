let USER = require('../model/user')
let bcrypt = require('bcrypt')
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for port 465, false for other ports
  auth: {
    user: "nadodakashak2023.katargam@gmail.com",
    pass: "lglewjtlcymxwqev",
  },
  tls: {
    rejectUnauthorized: false
  }
});

async function main(mail) {
  const info = await transporter.sendMail({
    from: 'nadodakashak2023.katargam@gmail.com', // sender address
    to: mail, // list of receivers
    subject: "Welcome to Hell!!", // Subject line
    // text: "", // plain text body
    html: "<b style='color: purple;'>Hello from the Mystrious <p style='color: red;'>Hell World hahahaha</p>....😈☠👹</b>", // html body
  });

  console.log("Message sent: %s", info.messageId);
  // Message sent: <d786aa62-4e0a-070a-47ed-0b0666549519@ethereal.email>
}


exports.userSignup = async function(req, res, next) {
    try {
      req.body.password = await bcrypt.hash(req.body.password, 10)
      let userData = await USER.create(req.body)
      main(userData.email);
      res.status(201).json({
        status: "sucess",
        message: "User Signup Sucessfully",
        data: userData,
      })
    } catch (error) {
      res.status(404).json({
        status: "fail",
        message: error.message,
      })
    }
}

exports.userLogin = async function(req, res, next) {
    try {
      let userData = await USER.findOne({email : req.body.email})
      if (!userData) {
        throw new Error("User Not Found")
      }
      let passwordVerify = await bcrypt.compare(req.body.password, userData.password)
      if (!passwordVerify) {
        throw new Error("Password invalid")
      }
      res.status(201).json({
        status: "sucess",
        message: "User Login Sucessfully",
      })
    } catch (error) {
      res.status(404).json({
        status: "fail",
        message: error.message,
      })
    }
}

exports.userAlldataFetchandSearch = async function (req, res, next) {
    try {
      let userData = await USER.find()
      // console.log(userData);
  
      res.status(200).json({
        status:"success",
        message: "Data Found Successfully",
        data: userData
      })
    } catch (error) {
      res.status(404).json({
        status: "fail",
        message: error.message,
      })
      res.render('user');
    }
}

exports.userFindSingleData = async function (req, res, next) {
    try {
      let userData = await USER.findById(req.params.id)
      // console.log(userData);
  
      res.status(200).json({
        status:"success",
        message: "Data Found Successfully",
        data: userData
      })
    } catch (error) {
      res.status(404).json({
        status: "fail",
        message: error.message,
      })

    }
}

exports.userDelete = async function (req, res, next) {
    try {
    let id = req.params.id
      let userData = await USER.findByIdAndDelete(id)
      // console.log(userData);
  
      res.status(200).json({
        status:"success",
        message: "User Deleted Successfully",
        data: userData
      })
    } catch (error) {
      res.status(404).json({
        status: "fail",
        message: error.message,
      })

    }
}

exports.userUpdate = async function (req, res, next) {
    try {
    let id = req.params.id
    // console.log(userData);
    let userData = await USER.findByIdAndUpdate(id, req.body, {new : true})
  
      res.status(200).json({
        status:"success",
        message: "User Updated Successfully",
        data: userData
      })
    } catch (error) {
      res.status(404).json({
        status: "fail",
        message: error.message,
      })

    }
  }