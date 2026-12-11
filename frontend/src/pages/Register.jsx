import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form);
      login(res.data.user, res.data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.msg || 'Register failed');
    }
  };

  return (
    <>
      <Header />
      <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 20px' }}>
        <form onSubmit={handleSubmit} className="card" style={{ width: '360px' }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '18px' }}>Create Account</h2>
          {error && <p style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>{error}</p>}
          <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>Register</button>
          <p style={{ marginTop: '14px', fontSize: '14px', textAlign: 'center' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--primary)' }}>Login</Link>
          </p>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default Register;