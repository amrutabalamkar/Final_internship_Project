import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User, Mail, Lock, Phone, Eye, EyeOff,
  AlertCircle, ArrowLeft, Loader2
} from 'lucide-react';
import API from '../api/axios';

function getStrength(pw) {
  if (!pw) return { pct: 0, color: '#A8A29E', label: '' };
  if (pw.length <= 4) return { pct: 25, color: '#DC2626', label: 'Weak' };
  if (pw.length <= 7) return { pct: 50, color: '#D97706', label: 'Fair' };
  const mixed = /(?=.*[a-zA-Z])(?=.*[0-9])/.test(pw);
  if (!mixed) return { pct: 60, color: '#D97706', label: 'Fair' };
  return { pct: 100, color: '#639922', label: 'Strong' };
}

function CustomerLogin() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('signin');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const [signIn, setSignIn] = useState({ email: '', password: '' });
  const [reg, setReg] = useState({ name: '', email: '', phone: '', password: '' });

  const inputWrap = {
    position: 'relative', display: 'flex', alignItems: 'center',
  };
  const iconLeft = {
    position: 'absolute', left: '12px', color: '#78716C', pointerEvents: 'none',
  };
  const iconRight = {
    position: 'absolute', right: '12px', color: '#78716C', cursor: 'pointer',
    background: 'none', border: 'none', padding: 0, display: 'flex',
  };
  const inputStyle = {
    width: '100%', height: '42px', paddingLeft: '38px', paddingRight: '12px',
    border: '1px solid rgba(0,0,0,0.08)', borderRadius: '8px', fontSize: '14px',
    color: '#1C1917', background: '#FFFFFF', outline: 'none',
    fontFamily: 'inherit', transition: 'border-color 0.2s',
  };
  const inputStylePw = { ...inputStyle, paddingRight: '38px' };
  const labelStyle = {
    display: 'block', fontSize: '13px', fontWeight: 500,
    color: '#1C1917', marginBottom: '6px',
  };
  const errStyle = {
    display: 'flex', gap: '4px', alignItems: 'center',
    fontSize: '12px', color: '#E24B4A', marginTop: '4px',
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setFormError(''); setFieldErrors({});
    const errs = {};
    if (!signIn.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signIn.email))
      errs.email = 'Enter a valid email address';
    if (!signIn.password) errs.password = 'Password is required';
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }

    setLoading(true);
    try {
      const res = await API.post('/api/customers/login', signIn);
      localStorage.setItem('customerToken', res.data.token);
      localStorage.setItem('customerName', res.data.customer.name);
      navigate('/booking');
    } catch (err) {
      console.error('Login error:', err.response || err);
      const data = err.response?.data;
      if (data?.fields) setFieldErrors(data.fields);
      else setFormError(data?.error || 'Login failed. Please try again.');
    } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setFormError(''); setFieldErrors({});
    const errs = {};
    if (!reg.name || reg.name.trim().length < 2)
      errs.name = 'Name must be at least 2 characters';
    if (!reg.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reg.email))
      errs.email = 'Enter a valid email address';
    const digits = reg.phone.replace(/[^0-9]/g, '');
    if (!reg.phone || !/^[0-9]{7,15}$/.test(digits))
      errs.phone = 'Enter a valid phone number';
    if (!reg.password || reg.password.length < 8 || !/(?=.*[a-zA-Z])(?=.*[0-9])/.test(reg.password))
      errs.password = 'Min 8 characters with a letter and a number';
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }

    setLoading(true);
    try {
      await API.post('/api/customers/register', reg);
      setTab('signin');
      setSignIn(prev => ({ ...prev, email: reg.email }));
      setReg({ name: '', email: '', phone: '', password: '' });
      setFormError('');
    } catch (err) {
      console.error('Registration error:', err.response || err);
      const data = err.response?.data;
      if (err.response?.status === 400 && data?.fields) {
        setFieldErrors(data.fields);
      } else if (err.response?.status === 409) {
        setFieldErrors({ email: data?.error || 'An account with this email already exists.' });
      } else {
        setFormError(data?.error || 'Registration failed. Please try again.');
      }
    } finally { setLoading(false); }
  };

  const strength = getStrength(reg.password);

  const FieldErr = ({ field }) => {
    if (!fieldErrors[field]) return null;
    return (
      <div style={errStyle}>
        <AlertCircle style={{ width: 12, height: 12, flexShrink: 0 }} />
        {fieldErrors[field]}
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF9', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        <div style={{ background: '#FFFFFF', borderRadius: '16px',
          padding: '40px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: 40, height: 40, backgroundColor: '#D85A30',
              borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User style={{ width: 20, height: 20, color: '#FFF' }} />
            </div>
          </div>
          <p style={{ fontSize: 20, fontWeight: 700, color: '#1C1917',
            textAlign: 'center', marginTop: 12 }}>Fork and Flame</p>
          <p style={{ fontSize: 13, color: '#78716C', textAlign: 'center', marginTop: 2 }}>
            Your reservation account
          </p>

          {/* Tabs */}
          <div style={{ marginTop: 20, background: '#F5F4F3', borderRadius: 8,
            padding: 4, display: 'flex' }}>
            {['signin', 'register'].map((t) => (
              <button key={t} onClick={() => { setTab(t); setFieldErrors({}); setFormError(''); }}
                style={{
                  flex: 1, height: 34, borderRadius: 6, fontSize: 13, fontWeight: 500,
                  textAlign: 'center', cursor: 'pointer', border: 'none', fontFamily: 'inherit',
                  transition: 'all 150ms ease',
                  background: tab === t ? '#FFFFFF' : 'transparent',
                  color: tab === t ? '#1C1917' : '#78716C',
                  boxShadow: tab === t ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                }}>
                {t === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Sign In Form */}
          {tab === 'signin' && (
            <form onSubmit={handleSignIn} style={{ marginTop: 20 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Email address</label>
                  <div style={inputWrap}>
                    <Mail style={{ ...iconLeft, width: 16, height: 16 }} />
                    <input type="email" placeholder="you@example.com" style={inputStyle}
                      value={signIn.email}
                      onChange={(e) => { setSignIn(p => ({ ...p, email: e.target.value })); setFieldErrors({}); }} />
                  </div>
                  <FieldErr field="email" />
                </div>
                <div>
                  <label style={labelStyle}>Password</label>
                  <div style={inputWrap}>
                    <Lock style={{ ...iconLeft, width: 16, height: 16 }} />
                    <input type={showPw ? 'text' : 'password'} placeholder="Enter your password"
                      style={inputStylePw} value={signIn.password}
                      onChange={(e) => { setSignIn(p => ({ ...p, password: e.target.value })); setFieldErrors({}); }} />
                    <button type="button" style={iconRight} onClick={() => setShowPw(!showPw)}>
                      {showPw ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
                    </button>
                  </div>
                  <FieldErr field="password" />
                </div>
              </div>

              {formError && (
                <div style={{ marginTop: 14, padding: '10px 12px', background: 'rgba(226,75,74,0.05)',
                  border: '1px solid rgba(226,75,74,0.2)', borderRadius: 8 }}>
                  <p style={{ fontSize: 13, color: '#E24B4A', margin: 0 }}>{formError}</p>
                </div>
              )}

              <button type="submit" disabled={loading}
                style={{
                  marginTop: 18, width: '100%', height: 44, backgroundColor: '#D85A30',
                  color: '#FFF', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
                  opacity: loading ? 0.6 : 1, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: 8, transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => { if (!loading) e.currentTarget.style.backgroundColor = '#c04e28'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#D85A30'; }}>
                {loading ? <><Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} /> Signing in...</> : 'Sign In'}
              </button>

              <p style={{ fontSize: 13, color: '#78716C', textAlign: 'center', marginTop: 14 }}>
                Don't have an account?{' '}
                <span style={{ color: '#D85A30', cursor: 'pointer', fontWeight: 500 }}
                  onClick={() => { setTab('register'); setFieldErrors({}); setFormError(''); }}>Create one</span>
              </p>
            </form>
          )}

          {/* Create Account Form */}
          {tab === 'register' && (
            <form onSubmit={handleRegister} style={{ marginTop: 20 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label style={labelStyle}>Full Name</label>
                  <div style={inputWrap}>
                    <User style={{ ...iconLeft, width: 16, height: 16 }} />
                    <input type="text" placeholder="Your full name" style={inputStyle}
                      value={reg.name}
                      onChange={(e) => { setReg(p => ({ ...p, name: e.target.value })); setFieldErrors({}); }} />
                  </div>
                  <FieldErr field="name" />
                </div>
                <div>
                  <label style={labelStyle}>Email Address</label>
                  <div style={inputWrap}>
                    <Mail style={{ ...iconLeft, width: 16, height: 16 }} />
                    <input type="email" placeholder="you@example.com" style={inputStyle}
                      value={reg.email}
                      onChange={(e) => { setReg(p => ({ ...p, email: e.target.value })); setFieldErrors({}); }} />
                  </div>
                  <FieldErr field="email" />
                </div>
                <div>
                  <label style={labelStyle}>Phone Number</label>
                  <div style={inputWrap}>
                    <Phone style={{ ...iconLeft, width: 16, height: 16 }} />
                    <input type="tel" placeholder="Your phone number" style={inputStyle}
                      value={reg.phone}
                      onChange={(e) => { setReg(p => ({ ...p, phone: e.target.value })); setFieldErrors({}); }} />
                  </div>
                  <FieldErr field="phone" />
                </div>
                <div>
                  <label style={labelStyle}>Password</label>
                  <div style={inputWrap}>
                    <Lock style={{ ...iconLeft, width: 16, height: 16 }} />
                    <input type={showPw ? 'text' : 'password'} placeholder="Create a password"
                      style={inputStylePw} value={reg.password}
                      onChange={(e) => { setReg(p => ({ ...p, password: e.target.value })); setFieldErrors({}); }} />
                    <button type="button" style={iconRight} onClick={() => setShowPw(!showPw)}>
                      {showPw ? <EyeOff style={{ width: 16, height: 16 }} /> : <Eye style={{ width: 16, height: 16 }} />}
                    </button>
                  </div>
                  <FieldErr field="password" />
                  {/* Strength bar */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                    <div style={{ flex: 1, height: 3, borderRadius: 999, background: '#E7E5E4' }}>
                      <div style={{ width: `${strength.pct}%`, height: '100%',
                        borderRadius: 999, background: strength.color,
                        transition: 'width 0.3s, background 0.3s' }} />
                    </div>
                    {strength.label && (
                      <span style={{ fontSize: 11, color: strength.color, fontWeight: 500, whiteSpace: 'nowrap' }}>
                        {strength.label}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {formError && (
                <div style={{ marginTop: 14, padding: '10px 12px', background: 'rgba(226,75,74,0.05)',
                  border: '1px solid rgba(226,75,74,0.2)', borderRadius: 8 }}>
                  <p style={{ fontSize: 13, color: '#E24B4A', margin: 0 }}>{formError}</p>
                </div>
              )}

              <button type="submit" disabled={loading}
                style={{
                  marginTop: 18, width: '100%', height: 44, backgroundColor: '#D85A30',
                  color: '#FFF', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600,
                  cursor: loading ? 'not-allowed' : 'pointer', fontFamily: 'inherit',
                  opacity: loading ? 0.6 : 1, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: 8, transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => { if (!loading) e.currentTarget.style.backgroundColor = '#c04e28'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#D85A30'; }}>
                {loading ? <><Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} /> Creating account...</> : 'Create Account'}
              </button>

              <p style={{ fontSize: 13, color: '#78716C', textAlign: 'center', marginTop: 14 }}>
                Already have an account?{' '}
                <span style={{ color: '#D85A30', cursor: 'pointer', fontWeight: 500 }}
                  onClick={() => { setTab('signin'); setFieldErrors({}); setFormError(''); }}>Sign in</span>
              </p>
            </form>
          )}
        </div>

        {/* Back link */}
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <button onClick={() => navigate('/')}
            style={{
              background: 'none', border: 'none', padding: 0, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 13, color: '#78716C', fontFamily: 'inherit',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#1C1917')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#78716C')}>
            <ArrowLeft style={{ width: 14, height: 14 }} />
            Back to home
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomerLogin;
