const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

const sampleDoctors = [
    {
        name: "Dr. Sarah Johnson",
        specialty: "Cardiologist",
        experience: 15,
        education: "Harvard Medical School",
        fees: 800,
        availableDays: ["Monday", "Wednesday", "Friday"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
        isAvailable: true
    },
    {
        name: "Dr. Michael Chen",
        specialty: "Neurologist",
        experience: 12,
        education: "Johns Hopkins University",
        fees: 900,
        availableDays: ["Monday", "Tuesday", "Thursday"],
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
        isAvailable: true
    },
    {
        name: "Dr. Emily Rodriguez",
        specialty: "Pediatrician",
        experience: 10,
        education: "Stanford University",
        fees: 600,
        availableDays: ["Monday", "Wednesday", "Friday", "Saturday"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964270f?w=400",
        isAvailable: true
    }
];

async function seedDoctors() {
    try {
        await mongoose.connect('mongodb://localhost:27017/smart_health');
        await Doctor.deleteMany({});
        await Doctor.insertMany(sampleDoctors);
        console.log('✅ Doctors seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding doctors:', error);
        process.exit(1);
    }
}

seedDoctors();