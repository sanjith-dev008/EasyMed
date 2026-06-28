const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Patient = require("../models/Patient");

const router = express.Router();

router.post("/register", async (req, res) => {

    try {

        const { name, email, password, phone } = req.body;

        const existingPatient = await Patient.findOne({ email });

        if (existingPatient) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const patient = new Patient({
            name,
            email,
            password: hashedPassword,
            phone
        });

        await patient.save();

        res.status(201).json({
            message: "Registration Successful"
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const patient = await Patient.findOne({ email });

        if (!patient) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            patient.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        const token = jwt.sign(
            {
                patientId: patient._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "Login Successful",
            token
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;