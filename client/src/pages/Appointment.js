// client/src/pages/Appointment.js (Enhanced)
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import './Appointment.css';

const Appointment = () => {
    const { user, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [formData, setFormData] = useState({
        doctorId: '',
        date: '',
        time: '',
        symptoms: '',
        paymentMethod: 'cash'
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/doctors');
            setDoctors(response.data);
        } catch (error) {
            console.error('Error fetching doctors:', error);
        }
    };

    const handleDoctorSelect = (doctor) => {
        setSelectedDoctor(doctor);
        setFormData({ ...formData, doctorId: doctor._id });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isAuthenticated) {
            toast.error('Please login to book an appointment');
            navigate('/login');
            return;
        }

        setLoading(true);
        try {
            const appointmentData = {
                ...formData,
                doctorName: selectedDoctor.name,
                doctorSpecialty: selectedDoctor.specialty,
                patientName: user.name,
                patientEmail: user.email,
                patientPhone: user.phone,
                amount: selectedDoctor.fees
            };

            const response = await axios.post('http://localhost:5000/api/appointments', appointmentData);

            if (response.data.success) {
                toast.success('Appointment booked successfully!');
                navigate('/dashboard');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to book appointment');
        }
        setLoading(false);
    };

    return (
        <div className="enhanced-appointment">
            <div className="appointment-hero">
                <h1>Book Your Health Consultation</h1>
                <p>Choose a doctor and schedule your appointment</p>
            </div>

            <div className="booking-container">
                <div className="doctors-selection">
                    <h2>Select Your Doctor</h2>
                    <div className="doctors-grid">
                        {doctors.map((doctor) => (
                            <motion.div
                                key={doctor._id}
                                className={`doctor-card ${selectedDoctor?._id === doctor._id ? 'selected' : ''}`}
                                whileHover={{ scale: 1.05 }}
                                onClick={() => handleDoctorSelect(doctor)}
                            >
                                <img src={doctor.image || 'https://via.placeholder.com/150'} alt={doctor.name} />
                                <h3>{doctor.name}</h3>
                                <p>{doctor.specialty}</p>
                                <div className="doctor-rating">⭐ {doctor.rating} / 5</div>
                                <div className="doctor-fees">₹{doctor.fees}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {selectedDoctor && (
                    <motion.div
                        className="booking-form"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h2>Book Appointment</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Doctor</label>
                                <input type="text" value={selectedDoctor.name} disabled />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Date</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Time</label>
                                    <select name="time" value={formData.time} onChange={handleChange} required>
                                        <option value="">Select time</option>
                                        <option value="09:00">09:00 AM</option>
                                        <option value="10:00">10:00 AM</option>
                                        <option value="11:00">11:00 AM</option>
                                        <option value="14:00">02:00 PM</option>
                                        <option value="15:00">03:00 PM</option>
                                        <option value="16:00">04:00 PM</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Symptoms / Reason for visit</label>
                                <textarea
                                    name="symptoms"
                                    value={formData.symptoms}
                                    onChange={handleChange}
                                    rows="4"
                                    placeholder="Describe your symptoms or reason for consultation"
                                    required
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label>Payment Method</label>
                                <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                                    <option value="cash">Pay at Clinic (Cash)</option>
                                    <option value="card">Credit/Debit Card</option>
                                    <option value="upi">UPI</option>
                                </select>
                            </div>

                            <div className="booking-summary">
                                <h3>Booking Summary</h3>
                                <div className="summary-item">
                                    <span>Consultation Fee:</span>
                                    <span>₹{selectedDoctor.fees}</span>
                                </div>
                                <div className="summary-item">
                                    <span>Platform Fee:</span>
                                    <span>₹20</span>
                                </div>
                                <div className="summary-item total">
                                    <span>Total Amount:</span>
                                    <span>₹{selectedDoctor.fees + 20}</span>
                                </div>
                            </div>

                            <button type="submit" className="book-btn" disabled={loading}>
                                {loading ? 'Booking...' : 'Confirm & Pay'}
                            </button>
                        </form>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Appointment;