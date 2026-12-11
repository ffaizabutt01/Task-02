import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: '#2d1b25', // Theme ka dark version (Mauve/Plum)
      color: '#f4e3e1', // Light text
      padding: '70px 20px 30px 20px',
      borderTop: '4px solid var(--primary)',
      fontFamily: 'sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '50px',
        marginBottom: '50px'
      }}>

        {/* Column 1: Links */}
        <div>
          <h3 style={{ color: 'var(--secondary)', fontSize: '20px', marginBottom: '25px', letterSpacing: '1px' }}>
            Rosé & Co.
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <li><Link to="/" style={{ color: '#f4e3e1', textDecoration: 'none', fontSize: '15px', transition: '0.3s' }}>Home</Link></li>
            <li><Link to="/login" style={{ color: '#f4e3e1', textDecoration: 'none', fontSize: '15px' }}>Admin Login</Link></li>
            <li><a href="#products" style={{ color: '#f4e3e1', textDecoration: 'none', fontSize: '15px' }}>Shop Collection</a></li>
            <li><a href="#contact" style={{ color: '#f4e3e1', textDecoration: 'none', fontSize: '15px' }}>Contact Us</a></li>
          </ul>
        </div>

        {/* Column 2: Newsletter (Exactly like reference) */}
        <div style={{ textAlign: 'center', borderLeft: '1px solid rgba(244, 227, 225, 0.1)', borderRight: '1px solid rgba(244, 227, 225, 0.1)', padding: '0 20px' }}>
          <h3 style={{ fontSize: '26px', marginBottom: '10px', fontWeight: '500' }}>Get Updates</h3>
          <p style={{ fontSize: '14px', fontStyle: 'italic', marginBottom: '25px', opacity: 0.8 }}>
            Subscribe to our newsletter to receive updates<br />and special announcements.
          </p>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="*Email" 
              style={{ padding: '12px', borderRadius: '4px', border: 'none', outline: 'none', fontSize: '14px', background: 'rgba(255,255,255,0.1)', color: 'white' }} 
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                placeholder="*First Name" 
                style={{ padding: '12px', borderRadius: '4px', border: 'none', outline: 'none', flex: 1, fontSize: '14px', background: 'rgba(255,255,255,0.1)', color: 'white' }} 
              />
              <button type="submit" style={{ padding: '12px 20px', background: 'white', color: '#2d1b25', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', letterSpacing: '1px' }}>
                SIGN UP
              </button>
            </div>
          </form>
        </div>

        {/* Column 3: Contact */}
        <div style={{ textAlign: 'right' }}>
          <h4 style={{ fontSize: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '10px' }}>
            Send Us A Message <span style={{ fontSize: '20px' }}>➔</span>
          </h4>
          <p style={{ fontSize: '15px', marginBottom: '15px', opacity: 0.8 }}>(92) 300-1234567</p>
          <p style={{ fontSize: '15px', lineHeight: '1.8', opacity: 0.8, marginBottom: '25px' }}>
            123 Fashion Street<br />
            Gulberg III, Lahore<br />
            Pakistan, 54000
          </p>
          
          {/* Social Icons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
            <a href="#" style={{ color: 'white', border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>f</a>
            <a href="#" style={{ color: 'white', border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>in</a>
            <a href="#" style={{ color: 'white', border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>ig</a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        paddingTop: '25px', 
        borderTop: '1px solid rgba(255,255,255,0.1)', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        fontSize: '13px',
        opacity: 0.6
      }}>
        <p>© 2025 Rosé &amp; Co. All Rights Reserved.</p>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;