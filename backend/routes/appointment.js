const express = require("express");
const Appointment = require("../models/Appointment");
const auth = require("../middleware/auth");

const router = express.Router();


router.post("/appointments", auth, async (req, res) => {

    try {

        const { doctorId, date } = req.body;

        const patientId = req.user.patientId;

        const appointment = new Appointment({
            patientId,
            doctorId,
            date
        });

        await appointment.save();

        res.status(201).json({
            message: "Appointment Booked Successfully"
        });

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

router.get("/appointments", auth, async (req, res) => {

    try {

        const appointments = await Appointment.find({

            patientId: req.user.patientId

        }).populate("doctorId");

        res.status(200).json(appointments);

    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


module.exports = router;