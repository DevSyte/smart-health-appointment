// client/src/pages/Home.js
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaStethoscope, FaAmbulance, FaUserMd, FaHeartbeat } from 'react-icons/fa';
import './Home.css';

const Home = () => {
    const services = [
        { icon: <FaStethoscope />, title: 'Expert Doctors', desc: 'Top specialists in every field' },
        { icon: <FaAmbulance />, title: '24/7 Emergency', desc: 'Round the clock emergency care' },
        { icon: <FaUserMd />, title: 'Online Consultation', desc: 'Video consultations available' },
        { icon: <FaHeartbeat />, title: 'Modern Equipment', desc: 'Latest medical technology' }
    ];

    return (
        <div className="home">
            {/* Hero Section with Video Background */}
            <div className="hero-section">
                <video autoPlay loop muted playsInline className="hero-video">
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-doctor-checking-a-patients-heartbeat-32358-large.mp4" type="video/mp4" />
                </video>
                <div className="hero-overlay"></div>
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1>Your Health, Our Priority</h1>
                    <p>Book appointments with top doctors and get the best healthcare services</p>
                    <Link to="/appointment" className="hero-btn">Book Appointment</Link>
                </motion.div>
            </div>

            {/* Services Section */}
            <div className="services-section">
                <h2>Our Services</h2>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="service-card"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Featured Doctors */}
            <div className="doctors-section">
                <h2>Meet Our Expert Doctors</h2>
                <div className="doctors-grid">
                    <div className="doctor-card">
                        <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400" alt="Doctor" />
                        <h3>Dr. Sarah Johnson</h3>
                        <p>Cardiologist</p>
                    </div>
                    <div className="doctor-card">
                        <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400" alt="Doctor" />
                        <h3>Dr. Michael Chen</h3>
                        <p>Neurologist</p>
                    </div>
                    <div className="doctor-card">
                        <img src="https://images.unsplash.com/photo-1594824476967-48c8b964270f?w=400" alt="Doctor" />
                        <h3>Dr. Emily Rodriguez</h3>
                        <p>Pediatrician</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;