import React, { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function Login(){
  const [email,setEmail]=useState('');
  const [pass,setPass]=useState('');
  const [isNew,setIsNew]=useState(false);

  const submit = async () => {
    try {
      let userCred;
      if (isNew) userCred = await createUserWithEmailAndPassword(auth, email, pass);
      else userCred = await signInWithEmailAndPassword(auth, email, pass);
      localStorage.setItem('user', JSON.stringify({ uid: userCred.user.uid, email }));
      window.location.href = '/';
    } catch (err){
      alert(err.message);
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
        maxWidth: '420px'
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
            Retail Insights
          </h1>
          <p style={{color: '#666', fontSize: '14px'}}>
            {isNew ? 'Create your account' : 'Welcome back'}
          </p>
        </div>

        <input 
          value={email} 
          placeholder="Email address" 
          type="email"
          onChange={e=>setEmail(e.target.value)} 
        />
        <input 
          value={pass} 
          placeholder="Password" 
          type="password" 
          onChange={e=>setPass(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && submit()}
        />
        
        <button onClick={submit} style={{width: '100%', marginBottom: '12px'}}>
          {isNew ? 'Create Account' : 'Sign In'}
        </button>
        
        <button 
          onClick={()=>setIsNew(!isNew)} 
          className="secondary"
          style={{width: '100%'}}
        >
          {isNew ? 'Already have an account?' : 'Create new account'}
        </button>
      </div>
    </div>
  );
}
