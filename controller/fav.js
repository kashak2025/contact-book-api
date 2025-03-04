let FAV = require("../model/fav");

exports.favCreate = async function (req, res, next) {
  try {
    let favData = await FAV.create(req.body);
    res.status(201).json({
      status: "sucess",
      message: "Favoutite Contact Created Sucessfully",
      data: favData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.favFetchAllandsearch = async function (req, res, next) {
  try {
    console.log("req",req.query.search);
    let favData;

    // if (req.query.search) {
        favData = await FAV.find();
    // } else {
    //   userData = await FAV.find();
    // }

    res.status(200).json({
      status: "success",
      message: "Data Found Successfully",
      data: favData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.favFindSingle = async function (req, res, next) {
  try {
    let id = req.params.id;
    let favData = await FAV.findById(id);
    // console.log(favData);

    res.status(200).json({
      status: "success",
      message: "Data Found Successfully",
      data: favData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

exports.favDelete = async function (req, res, next) {
  try {
    let id = req.params.id;
    let favData = await FAV.findByIdAndDelete(id);
    // console.log(favData);

    res.status(200).json({
      status: "success",
      message: "679c6a7e803cd8c28c340bef Deleted Successfully",
      data: favData,
    });
  } catch (error) {
    res.status(404).json({
      status: "fail",
      message: error.message,
    });
  }
};

