import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';

const AllProducts = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    axios.get('http://localhost:5000/api/items')
      .then(r => setItems(r.data))
      .catch(e => console.log(e));
  }, []);

  return (
    <>
      <Header />
      
      <div style={{ background: 'linear-gradient(135deg, var(--bg-light), var(--secondary))', padding: '40px 20px', textAlign: 'center', borderBottom: '1px solid var(--secondary)' }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '36px', margin: 0 }}>All Products</h1>
        <p style={{ color: '#6b4a5c', marginTop: '10px' }}>Explore our complete collection</p>
      </div>

      <main style={{ padding: '50px 40px 80px', maxWidth: '1200px', margin: '0 auto', minHeight: '60vh' }}>
        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: '12px', border: '1px solid var(--secondary)' }}>
            <h3 style={{ color: 'var(--primary)' }}>No products found!</h3>
            <p>Admin abhi tak koi product add nahi kiya gaya.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '25px'
          }}>
            {items.map(item => (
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

      <Footer />
    </>
  );
};

export default AllProducts;