
const express = require("express");
const route = express.Router();
const empController = require("../Controller/empController");
route.post("/DataSave", empController.DataSave );

// route.post("/DataSave", empController.DataSave);
route.post("/Display",empController.Display)

module.exports = route;
