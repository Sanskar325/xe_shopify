import React, { useState } from 'react';
import axios from 'axios';

export default function TenantSetup(){
  const [name, setName] = useState('');
  const [shopUrl, setShopUrl] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [loading, setLoading] = useState(false);

  const create = async () => {
    if (!name || !shopUrl) {
      alert('Please fill in all required fields');
      return;
    }
    
    setLoading(true);
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/tenants`, { name, shopUrl, accessToken });
      alert('✅ Tenant created successfully!\n\nTenant ID: ' + res.data.id + '\n\nPlease save this ID.');
      localStorage.setItem('tenantId', res.data.id);
      setName(''); setShopUrl(''); setAccessToken('');
      window.location.href = '/';
    } catch (err) {
      alert('❌ Error: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        padding: '48px',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        width: '100%',
        maxWidth: '520px'
      }}>
        <div style={{textAlign: 'center', marginBottom: '32px'}}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px'
          }}>
            Tenant Setup
          </h1>
          <p style={{color: '#666', fontSize: '14px'}}>
            Connect your Shopify store to get started
          </p>
        </div>

        <div style={{marginBottom: '16px'}}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#333',
            marginBottom: '8px'
          }}>
            Tenant Name *
          </label>
          <input 
            placeholder="e.g., My Store" 
            value={name} 
            onChange={e=>setName(e.target.value)}
          />
        </div>

        <div style={{marginBottom: '16px'}}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#333',
            marginBottom: '8px'
          }}>
            Shop URL *
          </label>
          <input 
            placeholder="shop.myshopify.com" 
            value={shopUrl} 
            onChange={e=>setShopUrl(e.target.value)}
          />
        </div>

        <div style={{marginBottom: '24px'}}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#333',
            marginBottom: '8px'
          }}>
            Access Token
          </label>
          <input 
            placeholder="Optional: Shopify access token" 
            value={accessToken} 
            onChange={e=>setAccessToken(e.target.value)}
            type="password"
          />
        </div>

        <button 
          onClick={create} 
          disabled={loading}
          style={{width: '100%', marginBottom: '12px'}}
        >
          {loading ? 'Creating...' : '🚀 Create Tenant'}
        </button>

        <button 
          onClick={() => window.location.href = '/'}
          className="secondary"
          style={{width: '100%'}}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
