import React, { useEffect, useState } from 'react';
import axios from 'axios';
import OrdersChart from '../components/OrdersChart';
import MetricsCard from '../components/MetricsCard';

export default function Dashboard(){
  const [tenantId, setTenantId] = useState(localStorage.getItem('tenantId') || '');
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{
    if (!tenantId) return;
    (async ()=>{
      try {
        setLoading(true);
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/metrics/${tenantId}`);
        setMetrics(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [tenantId]);

  const handleSync = async () => {
    if(!tenantId) return alert('Please set Tenant ID');
    setLoading(true);
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/ingest/products/${tenantId}`);
      await axios.post(`${process.env.REACT_APP_API_URL}/ingest/orders/${tenantId}`);
      await axios.post(`${process.env.REACT_APP_API_URL}/ingest/customers/${tenantId}`);
      alert('Sync completed successfully!');
    } catch(err) {
      alert('Sync failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  return (
    <div style={{minHeight: '100vh', padding: '24px'}}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          background: 'white',
          padding: '24px 32px',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '4px'
            }}>
              Insights Dashboard
            </h1>
            <p style={{color: '#666', fontSize: '14px'}}>Monitor your Shopify store performance</p>
          </div>
          <button onClick={logout} className="secondary">
            Logout
          </button>
        </div>

        {/* Tenant ID Input */}
        <div style={{
          background: 'white',
          padding: '24px 32px',
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          marginBottom: '24px'
        }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: '#333',
            marginBottom: '8px'
          }}>
            Tenant ID
          </label>
          <div style={{display: 'flex', gap: '12px', alignItems: 'center'}}>
            <input 
              value={tenantId} 
              onChange={e=>{setTenantId(e.target.value); localStorage.setItem('tenantId', e.target.value)}}
              placeholder="Enter your tenant ID"
              style={{flex: 1, marginBottom: 0}}
            />
            <button onClick={handleSync} disabled={loading || !tenantId}>
              {loading ? 'Syncing...' : '🔄 Sync Now'}
            </button>
          </div>
        </div>

        {/* Metrics Cards */}
        {metrics && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginBottom: '24px'
          }}>
            <MetricsCard title="Total Customers" value={metrics.totalCustomers} icon="👥"/>
            <MetricsCard title="Total Orders" value={metrics.totalOrders} icon="📦"/>
            <MetricsCard title="Total Revenue" value={`$${metrics.totalRevenue?.toFixed(2) || 0}`} icon="💰"/>
          </div>
        )}

        {/* Chart */}
        {metrics && (
          <div style={{
            background: 'white',
            padding: '32px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '600',
              marginBottom: '24px',
              color: '#333'
            }}>
              Orders Over Time
            </h2>
            <OrdersChart data={metrics.ordersByDate || []} />
          </div>
        )}

        {!metrics && !loading && tenantId && (
          <div style={{
            background: 'white',
            padding: '48px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <p style={{color: '#666', fontSize: '16px'}}>No data available. Click "Sync Now" to fetch data.</p>
          </div>
        )}

        {!tenantId && (
          <div style={{
            background: 'white',
            padding: '48px',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            textAlign: 'center'
          }}>
            <p style={{color: '#666', fontSize: '16px'}}>Please enter your Tenant ID to view insights.</p>
          </div>
        )}
      </div>
    </div>
  );
}
