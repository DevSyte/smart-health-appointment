// client/src/pages/Doctors.js
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Doctors.css';

const Doctors = () => {
    const doctors = [
        {
            id: 1,
            name: 'Dr. Sarah Johnson',
            specialty: 'Cardiologist',
            experience: '15+ years',
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500',
            education: 'Harvard Medical School',
            availability: 'Mon-Fri'
        },
        {
            id: 2,
            name: 'Dr. Michael Chen',
            specialty: 'Neurologist',
            experience: '12+ years',
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500',
            education: 'Johns Hopkins University',
            availability: 'Mon-Sat'
        },
        {
            id: 3,
            name: 'Dr. Emily Rodriguez',
            specialty: 'Pediatrician',
            experience: '10+ years',
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964270f?w=500',
            education: 'Stanford University',
            availability: 'Mon-Fri'
        },
        {
            id: 4,
            name: 'Dr. James Wilson',
            specialty: 'Orthopedic Surgeon',
            experience: '18+ years',
            image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500',
            education: 'Mayo Clinic',
            availability: 'Tue-Sat'
        },
        {
            id: 5,
            name: 'Dr. Lisa Anderson',
            specialty: 'Dermatologist',
            experience: '8+ years',
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964270f?w=500',
            education: 'UCLA Medical School',
            availability: 'Mon-Thu'
        },
        {
            id: 6,
            name: 'Dr. Robert Taylor',
            specialty: 'Psychiatrist',
            experience: '20+ years',
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500',
            education: 'Yale University',
            availability: 'Mon-Sat'
        }
    ];

    return (
        <div className="doctors-page">
            <div className="doctors-header">
                <h1>Our Expert Doctors</h1>
                <p>Meet our team of highly qualified medical professionals</p>
            </div>

            <div className="doctors-container">
                {doctors.map((doctor, index) => (
                    <motion.div
                        key={doctor.id}
                        className="doctor-profile"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.03 }}
                    >
                        <div className="doctor-image">
                            <img src={doctor.image} alt={doctor.name} />
                            <div className="doctor-overlay">
                                <Link to="/appointment" className="book-btn">Book Appointment</Link>
                            </div>
                        </div>
                        <div className="doctor-info">
                            <h3>{doctor.name}</h3>
                            <p className="specialty">{doctor.specialty}</p>
                            <div className="doctor-details">
                                <p><strong>Experience:</strong> {doctor.experience}</p>
                                <p><strong>Education:</strong> {doctor.education}</p>
                                <p><strong>Available:</strong> {doctor.availability}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Doctors;