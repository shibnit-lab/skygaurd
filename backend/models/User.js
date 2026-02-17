const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['pilot', 'medical', 'admin', 'crew'],
        default: 'pilot',
    },
    employeeId: {
        type: String,
        required: true,
        unique: true,
    },
    agency: {
        type: String,
        required: true,
    },
    designation: {
        type: String,
    },
    bloodGroup: {
        type: String,
    },
    phone: {
        type: String,
    },
    address: {
        type: String,
    },
    aviationDivision: {
        type: String,
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model('User', userSchema);
