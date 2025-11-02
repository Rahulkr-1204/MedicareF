const Doctor = require("../models/Doctor");
const User = require("../models/User");
const Appointment = require("../models/Appointment");

// Helper function to generate time slots (copied from previous context)
const generateTimeSlots = (start, end, interval = 30) => {
    const slots = [];
    let currentTime = new Date(`2000/01/01 ${start}`);
    const endTime = new Date(`2000/01/01 ${end}`);

    while (currentTime <= endTime) {
        slots.push(currentTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }));
        currentTime = new Date(currentTime.getTime() + interval * 60000); // Add interval minutes
    }
    return slots;
};


// @desc    Get all active doctors (for patient search/browsing)
// @route   GET /api/doctors
// @access  Public
const getAllDoctors = async (req, res) => {
    try {
        // Find all active doctor profiles and populate user details (name, email, photo)
        const doctors = await Doctor.find({ isActive: true })
            .populate('user', 'name email photo'); 

        res.json(doctors);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error fetching doctors." });
    }
};

// @desc    Get a specific doctor's profile
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({ _id: req.params.id, isActive: true })
            .populate('user', 'name email phone photo');

        if (!doctor) {
            return res.status(404).json({ message: "Doctor profile not found or not active." });
        }

        res.json(doctor);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error fetching doctor profile." });
    }
};

// @desc    Get available time slots for a doctor on a specific date
// @route   GET /api/doctors/:id/availability
// @access  Public
const getDoctorAvailability = async (req, res) => {
    const { date } = req.query;
    const doctorId = req.params.id;
    
    // ... (logic from previous context for calculating available slots)
    // NOTE: This logic relies heavily on the full Doctor schema with the 'schedule' array.

    if (!date) {
        return res.status(400).json({ message: "Date query parameter is required." });
    }

    const queryDate = new Date(date).toISOString().split('T')[0];

    try {
        const doctor = await Doctor.findById(doctorId);
        if (!doctor || !doctor.isActive) {
            return res.status(404).json({ message: "Doctor not found or inactive." });
        }

        const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
        const daySchedule = doctor.schedule.find(s => s.day === dayOfWeek);

        if (!daySchedule) {
            return res.json({ slots: [], message: `Doctor is not available on ${dayOfWeek}.` });
        }

        const allSlots = generateTimeSlots(daySchedule.startTime, daySchedule.endTime);

        const bookedAppointments = await Appointment.find({
            doctor: doctorId,
            date: queryDate,
            status: { $in: ['Pending', 'Confirmed'] }
        });

        const bookedTimeSlots = bookedAppointments.map(app => app.timeSlot);
        const availableSlots = allSlots.filter(slot => !bookedTimeSlots.includes(slot));

        res.json({ slots: availableSlots });
    } catch (error) {
        console.error("Availability error:", error);
        res.status(500).json({ message: "Server error calculating availability." });
    }
};


// @desc    Get the profile of the currently logged-in doctor
// @route   GET /api/doctors/me
// @access  Private (Doctor only)
const getLoggedInDoctorProfile = async (req, res) => {
    try {
        // req.user is available from the protect middleware
        const doctor = await Doctor.findOne({ user: req.user.id })
            .populate('user', 'name email phone photo');

        if (!doctor) {
            // If a User exists with role 'doctor' but no Doctor profile, prompt them to create one
            return res.status(404).json({ message: "Doctor profile not yet initialized." });
        }

        res.json(doctor);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error fetching doctor profile." });
    }
};

// @desc    Update the profile of the currently logged-in doctor
// @route   PUT /api/doctors/me
// @access  Private (Doctor only)
const updateDoctorProfile = async (req, res) => {
    try {
        const doctor = await Doctor.findOneAndUpdate(
            { user: req.user.id },
            req.body,
            { new: true, runValidators: true }
        ).populate('user', 'name email phone photo');

        if (!doctor) {
            return res.status(404).json({ message: "Doctor profile not found." });
        }

        res.json(doctor);
    } catch (error) {
        console.error("Update error:", error);
        if (error.name === 'ValidationError') {
             return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: "Server error updating profile." });
    }
};

module.exports = {
    getAllDoctors,
    getDoctorProfile,
    getDoctorAvailability,
    getLoggedInDoctorProfile,
    updateDoctorProfile,
};
