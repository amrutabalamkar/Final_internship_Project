import { useNavigate } from 'react-router-dom';
import { UtensilsCrossed, CalendarDays, User, ShieldCheck } from 'lucide-react';

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#FAFAF9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <div
        style={{
          maxWidth: '400px',
          width: '100%',
          background: '#FFFFFF',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}
      >
        {/* Logo area */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              backgroundColor: '#D85A30',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <UtensilsCrossed style={{ width: '24px', height: '24px', color: '#FFFFFF' }} />
          </div>
        </div>
        <p
          style={{
            fontSize: '18px',
            fontWeight: 700,
            color: '#1C1917',
            textAlign: 'center',
            marginTop: '12px',
          }}
        >
          TableMap
        </p>
        <p
          style={{
            color: '#78716C',
            fontSize: '13px',
            textAlign: 'center',
            marginTop: '4px',
          }}
        >
          Reserve your table in seconds
        </p>

        {/* Restaurant name block */}
        <hr
          style={{
            border: 'none',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            marginTop: '20px',
            marginBottom: '20px',
          }}
        />
        <h1
          style={{
            fontSize: '28px',
            fontWeight: 700,
            color: '#1C1917',
            textAlign: 'center',
            letterSpacing: '-0.02em',
            margin: 0,
          }}
        >
          Fork and Flame
        </h1>
        <p
          style={{
            color: '#78716C',
            fontSize: '13px',
            textAlign: 'center',
            marginTop: '6px',
          }}
        >
          Fine dining in the heart of the city
        </p>
        <hr
          style={{
            border: 'none',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            marginTop: '20px',
            marginBottom: '20px',
          }}
        />

        {/* Three buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Button 1 — Book a Table (primary) */}
          <button
            onClick={() => navigate('/booking')}
            id="book-a-table"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              height: '44px',
              backgroundColor: '#D85A30',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#c04e28')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#D85A30')}
          >
            <CalendarDays style={{ width: '18px', height: '18px' }} />
            Book a Table
          </button>

          {/* Button 2 — Customer Login (secondary outlined) */}
          <button
            onClick={() => navigate('/customer-login')}
            id="customer-login"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              height: '44px',
              backgroundColor: 'transparent',
              color: '#D85A30',
              border: '1px solid #D85A30',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'background-color 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(216,90,48,0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <User style={{ width: '18px', height: '18px' }} />
            Customer Login
          </button>

          {/* Button 3 — Admin Login (secondary outlined) */}
          <button
            onClick={() => navigate('/login')}
            id="admin-login"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              width: '100%',
              height: '44px',
              backgroundColor: 'transparent',
              color: '#D85A30',
              border: '1px solid #D85A30',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'background-color 0.2s, color 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(216,90,48,0.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <ShieldCheck style={{ width: '18px', height: '18px' }} />
            Admin Login
          </button>
        </div>

        {/* Footer */}
        <p
          style={{
            color: '#78716C',
            fontSize: '12px',
            textAlign: 'center',
            marginTop: '24px',
          }}
        >
          TableMap &copy; {new Date().getFullYear()}. All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default LandingPage;
