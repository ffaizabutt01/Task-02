import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Landing = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/api/items').then(r => setItems(r.data)).catch(e => console.log(e));
    axios.get('http://localhost:5000/api/categories').then(r => setCategories(r.data)).catch(e => console.log(e));
  }, []);

  const defaultCategories = ['Clothing', 'Shoes', 'Accessories', 'Bags', 'Watches'];
  const displayCategories = categories.length > 0 ? categories : defaultCategories;
  
  const topProducts = items.slice(0, 4);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Header />

      <section style={{
        background: 'linear-gradient(135deg, var(--bg-light), var(--secondary))',
        padding: '90px 20px',
        textAlign: 'center',
        borderBottom: '1px solid var(--secondary)'
      }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '50px', marginBottom: '15px', fontWeight: '800' }}>
          Elevate Your Style with Us
        </h1>
        <p style={{ fontSize: '18px', color: '#6b4a5c', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px auto' }}>
          Discover the latest trends, premium quality, and exclusive collections fetched live from our store.
        </p>
        <a href="#products" className="btn-primary" style={{ padding: '14px 35px', fontSize: '16px', textDecoration: 'none' }}>
          Shop Now 🛍️
        </a>
      </section>

      <section style={{ padding: '50px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--primary)', marginBottom: '25px', fontSize: '28px' }}>Shop by Category</h2>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '15px' }}>
          {displayCategories.map((c, index) => (
            <span key={index} style={{
              background: 'white',
              border: '1.5px solid var(--secondary)',
              color: 'var(--primary)',
              padding: '12px 28px',
              borderRadius: '30px',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 10px rgba(133, 79, 108, 0.08)',
              transition: '0.3s'
            }}>
              {c.name || c}
            </span>
          ))}
        </div>
      </section>

      <main id="products" style={{ padding: '20px 40px 60px 40px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '30px' }}>
          <div>
            <h2 style={{ color: 'var(--primary)', fontSize: '32px', margin: 0 }}>Best Sellers</h2>
            <p style={{ color: '#777', margin: '5px 0 0 0' }}>Handpicked just for you</p>
          </div>
          <Link to="/products" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'underline' }}>View All</Link>
        </div>

        {topProducts.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '60px 20px', background: 'white',
            borderRadius: '12px', border: '2px dashed var(--secondary)'
          }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '10px' }}>Store is currently empty 🛒</h3>
            <p style={{ color: '#777', marginBottom: '20px' }}>Looks like we are updating our inventory. Please check back soon!</p>
            <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'underline' }}>
              Login as Admin to add products
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '25px'
          }}>
            {topProducts.map(item => (
              <div key={item._id} className="card" style={{ display: 'flex', flexDirection: 'column', padding: '15px' }}>
                <div style={{ height: '200px', borderRadius: '8px', overflow: 'hidden', marginBottom: '15px' }}>
                  <img 
                    src={item.imageUrl || 'https://i.pinimg.com/736x/53/68/2a/53682aef5310ad74eeb21313769b37c6.jpg'} 
                    alt={item.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
                <h3 style={{ color: 'var(--primary)', fontSize: '18px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px', flexGrow: 1 }}>{item.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <strong style={{ color: 'var(--primary)', fontSize: '20px' }}>Rs. {item.price}</strong>
                  <button className="btn-primary" style={{ padding: '8px 15px', fontSize: '13px' }}>Add to Cart</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <section style={{ background: 'white', padding: '80px 40px', borderTop: '1px solid var(--secondary)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '50px' }}>
          <div style={{ flex: '1 1 400px' }}>
            <img 
              src='https://i.pinimg.com/736x/53/68/2a/53682aef5310ad74eeb21313769b37c6.jpg' 
              alt="About Store" 
              style={{ width: '100%', borderRadius: '15px', boxShadow: '0 10px 30px rgba(133, 79, 108, 0.15)' }} 
            />
          </div>
          <div style={{ flex: '1 1 400px' }}>
            <h2 style={{ color: 'var(--primary)', fontSize: '36px', marginBottom: '20px' }}>About Our Store</h2>
            <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.8', marginBottom: '15px' }}>
              Welcome to Rosé &amp; Co., your ultimate destination for premium fashion and lifestyle products. We believe that style is a personal expression, and our curated collection is designed to help you stand out.
            </p>
            <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.8', marginBottom: '25px' }}>
              From the latest trends to timeless classics, we bring you the best quality at unbeatable prices. Join our community and elevate your everyday look!
            </p>
            <Link to="/register" className="btn-primary" style={{ padding: '12px 25px', textDecoration: 'none' }}>
              Join Us Today
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 20px' }}>
        <h2 style={{ color: 'var(--primary)', textAlign: 'center', fontSize: '36px', marginBottom: '50px' }}>Why Choose Us?</h2>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', textAlign: 'center' }}>
          <div className="card" style={{ padding: '30px 20px' }}>
            <h2 style={{ fontSize: '40px', marginBottom: '15px' }}>🚚</h2>
            <h4 style={{ color: 'var(--primary)', fontSize: '20px', marginBottom: '10px' }}>Fast Delivery</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>Get your order within 2-3 days anywhere in Pakistan.</p>
          </div>
          <div className="card" style={{ padding: '30px 20px' }}>
            <h2 style={{ fontSize: '40px', marginBottom: '15px' }}>✨</h2>
            <h4 style={{ color: 'var(--primary)', fontSize: '20px', marginBottom: '10px' }}>Premium Quality</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>100% original and branded items sourced directly.</p>
          </div>
          <div className="card" style={{ padding: '30px 20px' }}>
            <h2 style={{ fontSize: '40px', marginBottom: '15px' }}>🔒</h2>
            <h4 style={{ color: 'var(--primary)', fontSize: '20px', marginBottom: '10px' }}>Secure Payment</h4>
            <p style={{ fontSize: '14px', color: '#666' }}>Your data and transactions are completely safe with us.</p>
          </div>
        </div>
      </section>

      <section id="contact" style={{ background: 'var(--primary)', padding: '80px 20px', color: 'white' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '50px' }}>
          
          <div style={{ flex: '1 1 350px' }}>
            <h2 style={{ fontSize: '36px', marginBottom: '20px' }}>Get in Touch</h2>
            <p style={{ fontSize: '16px', opacity: 0.9, lineHeight: '1.8', marginBottom: '30px' }}>
              Have a question about our products or need help with your order? Drop us a message and our team will get back to you within 24 hours.
            </p>
            <div style={{ fontSize: '16px', lineHeight: '2' }}>
              <p>📍 123 Fashion Street, Lahore, Pakistan</p>
              <p>📞 +92 300 1234567</p>
              <p>✉️ support@mystore.com</p>
            </div>
          </div>

          <div style={{ flex: '1 1 350px', background: 'white', padding: '30px', borderRadius: '12px' }}>
            <h3 style={{ color: 'var(--primary)', marginBottom: '20px', fontSize: '22px' }}>Send a Message</h3>
            {submitted ? (
              <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                <h4 style={{ margin: 0 }}>Thank you! ✅</h4>
                <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>Your message has been sent successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  value={contactForm.name} 
                  onChange={e => setContactForm({...contactForm, name: e.target.value})} 
                  required 
                  style={{ margin: 0 }}
                />
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  value={contactForm.email} 
                  onChange={e => setContactForm({...contactForm, email: e.target.value})} 
                  required 
                  style={{ margin: 0 }}
                />
                <textarea 
                  placeholder="Your Message" 
                  rows="4" 
                  value={contactForm.message} 
                  onChange={e => setContactForm({...contactForm, message: e.target.value})} 
                  required 
                  style={{ margin: 0, resize: 'none' }}
                ></textarea>
                <button type="submit" className="btn-primary" style={{ padding: '12px', fontSize: '16px', marginTop: '5px' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Landing;