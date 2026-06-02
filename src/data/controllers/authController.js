const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");

const registerUser = async (req, res) => {
  try {
    const { userName, email, password, role = "user" } = req.body;

    const existingUser = await userModel.findOne({
      $or: [{ userName }, { email }],
    });

    if(existingUser) {
      return res.status(409).json({
        status: "Failed",
        message: "user already exist",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      userName,
      email,
      password: hashedPassword,
      role,
    });

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
    );

    res.cookie("token", token);

    user.password = undefined;

    res.status(201).json({
      status: "success",
      user,
    });
  } 
    catch (error) {
    console.error("Error in registerUser:", error);
    res.status(500).json({
      status: "Failed",
      message: "Internal server error",
    });
  }
};

module.exports = { registerUser };
