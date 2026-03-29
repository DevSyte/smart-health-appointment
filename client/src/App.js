import React, { useState, useEffect } from 'react';

function App() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', phone: '' });
  const [showRegister, setShowRegister] = useState(false);
  const [appointmentMessage, setAppointmentMessage] = useState('');

  // Real doctor images that will work
  const getDoctorImage = (doctorName, specialty) => {
    const images = {
      'Dr. Sarah Johnson': 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?w=400&h=300&fit=crop',
      'Dr. Michael Chen': 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?w=400&h=300&fit=crop',
      'Dr. Emily Rodriguez': 'https://images.pexels.com/photos/5215025/pexels-photo-5215025.jpeg?w=400&h=300&fit=crop',
      'Dr. James Wilson': 'https://images.pexels.com/photos/5327655/pexels-photo-5327655.jpeg?w=400&h=300&fit=crop',
      'Dr. Lisa Anderson': 'https://images.pexels.com/photos/5215022/pexels-photo-5215022.jpeg?w=400&h=300&fit=crop'
    };
    return images[doctorName] || 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?w=400&h=300&fit=crop';
  };

  useEffect(() => {
    fetchDoctors();
    checkLoginStatus();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/doctors');
      const data = await response.json();
      if (data.success) {
        setDoctors(data.data);
      } else {
        setError('Failed to load doctors');
      }
    } catch (err) {
      setError('Error connecting to server');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const checkLoginStatus = () => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setIsLoggedIn(true);
        setUser(data.user);
        setShowLogin(false);
        setLoginData({ email: '', password: '' });
        alert('Login successful!');
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (err) {
      alert('Error logging in');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerData)
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setIsLoggedIn(true);
        setUser(data.user);
        setShowRegister(false);
        setRegisterData({ name: '', email: '', password: '', phone: '' });
        alert('Registration successful!');
      } else {
        alert(data.message || 'Registration failed');
      }
    } catch (err) {
      alert('Error registering');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    alert('Logged out successfully');
  };

  const bookAppointment = async (doctor) => {
    if (!isLoggedIn) {
      setShowLogin(true);
      return;
    }

    const appointmentData = {
      doctorId: doctor._id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      patientName: user.name,
      patientEmail: user.email,
      patientPhone: user.phone || '',
      date: new Date().toISOString().split('T')[0],
      time: '10:00 AM',
      symptoms: 'General consultation',
      amount: doctor.fees
    };

    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(appointmentData)
      });
      const data = await response.json();
      if (data.success) {
        setAppointmentMessage(data.message);
        setTimeout(() => setAppointmentMessage(''), 5000);
      } else {
        alert(data.message || 'Booking failed');
      }
    } catch (err) {
      alert('Error booking appointment');
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading doctors...</p>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.logo}>🏥 SmartHealth</h1>
          <div style={styles.userSection}>
            {isLoggedIn ? (
              <div style={styles.userInfo}>
                <span>👋 Welcome, {user?.name}</span>
                <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
              </div>
            ) : (
              <div>
                <button onClick={() => { setShowLogin(true); setShowRegister(false); }} style={styles.loginBtn}>Login</button>
                <button onClick={() => { setShowRegister(true); setShowLogin(false); }} style={styles.registerBtn}>Register</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <h1>Your Health, Our Priority</h1>
          <p>Book appointments with top doctors and get the best healthcare services</p>
        </div>
      </div>

      <div style={styles.doctorsSection}>
        <h2 style={styles.sectionTitle}>Our Expert Doctors</h2>
        {appointmentMessage && (
          <div style={styles.successMessage}>{appointmentMessage}</div>
        )}
        {error && (
          <div style={styles.errorMessage}>{error}</div>
        )}
        <div style={styles.doctorsGrid}>
          {doctors.map((doctor) => (
            <div key={doctor._id} style={styles.doctorCard}>
              <div style={styles.imageContainer}>
                <img
                  src={getDoctorImage(doctor.name, doctor.specialty)}
                  alt={doctor.name}
                  style={styles.doctorImage}
                />
              </div>
              <div style={styles.doctorInfo}>
                <h3>{doctor.name}</h3>
                <p style={styles.specialty}>{doctor.specialty}</p>
                <div style={styles.details}>
                  <p><strong>Experience:</strong> {doctor.experience} years</p>
                  <p><strong>Education:</strong> {doctor.education}</p>
                  <p><strong>Fees:</strong> ₹{doctor.fees}</p>
                  <p><strong>Rating:</strong> ⭐ {doctor.rating}/5</p>
                </div>
                <button onClick={() => bookAppointment(doctor)} style={styles.bookBtn}>
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showLogin && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
              <input type="email" placeholder="Email" value={loginData.email} onChange={(e) => setLoginData({ ...loginData, email: e.target.value })} style={styles.input} required />
              <input type="password" placeholder="Password" value={loginData.password} onChange={(e) => setLoginData({ ...loginData, password: e.target.value })} style={styles.input} required />
              <button type="submit" style={styles.submitBtn}>Login</button>
              <button type="button" onClick={() => setShowLogin(false)} style={styles.closeBtn}>Close</button>
            </form>
          </div>
        </div>
      )}

      {showRegister && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
              <input type="text" placeholder="Full Name" value={registerData.name} onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })} style={styles.input} required />
              <input type="email" placeholder="Email" value={registerData.email} onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })} style={styles.input} required />
              <input type="password" placeholder="Password" value={registerData.password} onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })} style={styles.input} required />
              <input type="tel" placeholder="Phone Number" value={registerData.phone} onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })} style={styles.input} required />
              <button type="submit" style={styles.submitBtn}>Register</button>
              <button type="button" onClick={() => setShowRegister(false)} style={styles.closeBtn}>Close</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '18px',
    color: '#667eea',
    background: 'white'
  },
  spinner: {
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    animation: 'spin 1s linear infinite',
    marginBottom: '10px'
  },
  header: {
    background: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    margin: 0,
    color: '#667eea',
    fontSize: '24px'
  },
  userSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  loginBtn: {
    padding: '8px 20px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '10px'
  },
  registerBtn: {
    padding: '8px 20px',
    background: '#48bb78',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  logoutBtn: {
    padding: '8px 20px',
    background: '#f56565',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  hero: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '80px 20px',
    textAlign: 'center'
  },
  heroContent: {
    maxWidth: '800px',
    margin: '0 auto'
  },
  doctorsSection: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '60px 20px',
    background: 'white',
    borderRadius: '20px',
    marginTop: '-40px',
    position: 'relative',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
  },
  sectionTitle: {
    textAlign: 'center',
    fontSize: '32px',
    color: '#333',
    marginBottom: '40px'
  },
  successMessage: {
    background: '#c6f6d5',
    color: '#22543d',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  errorMessage: {
    background: '#fed7d7',
    color: '#9b2c2c',
    padding: '15px',
    borderRadius: '8px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  doctorsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '30px'
  },
  doctorCard: {
    background: 'white',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer'
  },
  imageContainer: {
    height: '280px',
    overflow: 'hidden',
    backgroundColor: '#f0f0f0'
  },
  doctorImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s'
  },
  doctorInfo: {
    padding: '20px'
  },
  specialty: {
    color: '#667eea',
    fontWeight: 'bold',
    marginBottom: '10px',
    fontSize: '16px'
  },
  details: {
    marginTop: '10px'
  },
  bookBtn: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '15px',
    transition: 'transform 0.2s'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  modalContent: {
    background: 'white',
    padding: '30px',
    borderRadius: '15px',
    width: '400px',
    maxWidth: '90%'
  },
  input: {
    width: '100%',
    padding: '12px',
    margin: '10px 0',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px'
  },
  submitBtn: {
    width: '100%',
    padding: '12px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px'
  },
  closeBtn: {
    width: '100%',
    padding: '12px',
    background: '#f56565',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '10px'
  }
};

const styleSheet = document.createElement("style");
styleSheet.textContent = "@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } } .doctor-card:hover { transform: translateY(-5px); box-shadow: 0 15px 30px rgba(0,0,0,0.2); } .doctor-card:hover img { transform: scale(1.05); }";
document.head.appendChild(styleSheet);

export default App;