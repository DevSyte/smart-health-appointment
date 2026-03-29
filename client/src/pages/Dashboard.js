// client/src/pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaCalendarCheck, FaUserMd, FaClock, FaHeartbeat } from 'react-icons/fa';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        upcoming: 0,
        completed: 0
    });

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/appointments/my-appointments');
            setAppointments(response.data);
            calculateStats(response.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        }
    };

    const calculateStats = (data) => {
        const now = new Date();
        const upcoming = data.filter(apt => new Date(apt.date) > now && apt.status !== 'cancelled');
        const completed = data.filter(apt => apt.status === 'completed');
        setStats({
            total: data.length,
            upcoming: upcoming.length,
            completed: completed.length
        });
    };

    const statsCards = [
        { icon: <FaCalendarCheck />, title: 'Total Appointments', value: stats.total, color: '#667eea' },
        { icon: <FaClock />, title: 'Upcoming', value: stats.upcoming, color: '#48bb78' },
        { icon: <FaHeartbeat />, title: 'Completed', value: stats.completed, color: '#ed8936' }
    ];

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome back, {user?.name}!</h1>
                <p>Here's your health summary</p>
            </div>

            <div className="stats-grid">
                {statsCards.map((stat, index) => (
                    <motion.div
                        key={index}
                        className="stat-card"
                        whileHover={{ scale: 1.05 }}
                        style={{ borderBottom: `4px solid ${stat.color}` }}
                    >
                        <div className="stat-icon" style={{ color: stat.color }}>
                            {stat.icon}
                        </div>
                        <div className="stat-info">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="recent-appointments">
                <h2>Recent Appointments</h2>
                <div className="appointments-list">
                    {appointments.slice(0, 5).map((apt, index) => (
                        <motion.div
                            key={apt._id}
                            className="appointment-item"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="appointment-info">
                                <h4>{apt.doctorName}</h4>
                                <p>{apt.doctorSpecialty}</p>
                                <span className="date">{new Date(apt.date).toLocaleDateString()} at {apt.time}</span>
                            </div>
                            <div className={`status-badge ${apt.status}`}>
                                {apt.status}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;