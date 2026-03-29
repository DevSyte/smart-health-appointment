const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Store users and appointments
let users = [];
let appointments = [];

// Doctors with REAL, GUARANTEED WORKING images
const doctors = [
  {
    _id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    experience: 15,
    education: "Harvard Medical School",
    fees: 800,
    rating: 4.8,
    image: "https://cdn.pixabay.com/photo/2020/12/15/16/25/doctor-5834569_640.jpg",
    isAvailable: true
  },
  {
    _id: "2",
    name: "Dr. Michael Chen",
    specialty: "Neurologist",
    experience: 12,
    education: "Johns Hopkins University",
    fees: 900,
    rating: 4.7,
    image: "https://cdn.pixabay.com/photo/2021/08/26/16/45/doctor-6576371_640.jpg",
    isAvailable: true
  },
  {
    _id: "3",
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrician",
    experience: 10,
    education: "Stanford University",
    fees: 600,
    rating: 4.9,
    image: "https://cdn.pixabay.com/photo/2019/11/22/18/04/doctor-4645239_640.jpg",
    isAvailable: true
  },
  {
    _id: "4",
    name: "Dr. James Wilson",
    specialty: "Orthopedic Surgeon",
    experience: 18,
    education: "Mayo Clinic",
    fees: 1000,
    rating: 4.6,
    image: "https://cdn.pixabay.com/photo/2020/06/29/18/31/doctor-5353990_640.jpg",
    isAvailable: true
  },
  {
    _id: "5",
    name: "Dr. Lisa Anderson",
    specialty: "Dermatologist",
    experience: 8,
    education: "UCLA Medical School",
    fees: 700,
    rating: 4.8,
    image: "https://cdn.pixabay.com/photo/2017/09/06/13/18/doctor-2721408_640.jpg",
    isAvailable: true
  }
];

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Smart Health API is running',
    doctors: doctors.length,
    users: users.length
  });
});

// Get all doctors
app.get('/api/doctors', (req, res) => {
  res.json({ success: true, data: doctors });
});

// Register
app.post('/api/auth/register', (req, res) => {
  console.log('Registration:', req.body.email);
  
  const { name, email, password, phone } = req.body;
  
  if (!name || !email || !password || !phone) {
    return res.status(400).json({ success: false, message: 'All fields required' });
  }
  
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }
  
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password,
    phone,
    createdAt: new Date()
  };
  
  users.push(newUser);
  console.log('User registered:', email);
  
  res.json({
    success: true,
    token: newUser.id,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone
    }
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  console.log('Login attempt:', req.body.email);
  
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  
  console.log('Login successful:', email);
  
  res.json({
    success: true,
    token: user.id,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone
    }
  });
});

// Get current user
app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ success: false, message: 'No token' });
  }
  
  const user = users.find(u => u.id === token);
  
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid user' });
  }
  
  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone
    }
  });
});

// Book appointment
app.post('/api/appointments', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  console.log('Booking - Token:', token);
  
  if (!token) {
    return res.status(401).json({ success: false, message: 'Please login first' });
  }
  
  const user = users.find(u => u.id === token);
  
  if (!user) {
    console.log('User not found with token:', token);
    return res.status(401).json({ success: false, message: 'Please login again' });
  }
  
  console.log('Booking for user:', user.name);
  
  const appointment = {
    _id: Date.now().toString(),
    ...req.body,
    userId: user.id,
    patientName: user.name,
    patientEmail: user.email,
    status: 'confirmed',
    bookedAt: new Date()
  };
  
  appointments.push(appointment);
  console.log('Appointment booked:', appointment.doctorName);
  
  res.json({
    success: true,
    message: `✅ Appointment booked with ${appointment.doctorName} successfully!`,
    data: appointment
  });
});

// Get user appointments
app.get('/api/appointments/my-appointments', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ success: false, message: 'Please login' });
  }
  
  const userAppointments = appointments.filter(a => a.userId === token);
  
  res.json({
    success: true,
    data: userAppointments
  });
});

// Debug endpoint
app.get('/api/debug/users', (req, res) => {
  res.json({
    users: users.map(u => ({ id: u.id, name: u.name, email: u.email })),
    total: users.length
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log('🚀 SMART HEALTH BACKEND SERVER');
  console.log('='.repeat(60));
  console.log(`📍 Server: http://localhost:${PORT}`);
  console.log(`👨‍⚕️ Doctors loaded: ${doctors.length}`);
  console.log(`🖼️  Images: Real doctor photos from Pixabay`);
  console.log('='.repeat(60));
  console.log('\n✅ Backend is ready!\n');
});
