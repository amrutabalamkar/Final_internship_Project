import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, UtensilsCrossed, CalendarDays, Clock,
  Users, User, Phone, Loader2, LogOut
} from 'lucide-react';
import API from '../api/axios';
import ConfirmationCard from '../components/ConfirmationCard';
import floorplan from '../assets/floorplan.jpg';

const TIME_SLOTS = [
  '12:00 PM \u2013 1:00 PM',
  '1:00 PM \u2013 2:00 PM',
  '7:00 PM \u2013 8:00 PM',
  '8:00 PM \u2013 9:00 PM',
  '9:00 PM \u2013 10:00 PM',
];

const TABLE_OPTIONS = Array.from({ length: 16 }, (_, i) => i + 1);

function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

function CustomerBooking() {
  const navigate = useNavigate();
  const customerName = localStorage.getItem('customerName') || '';

  const [form, setForm] = useState({
    date: getTodayDate(),
    timeSlot: TIME_SLOTS[0],
    tableNumber: '',
    customerName: '',
    customerPhone: '',
    guestCount: 1,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'guestCount' || name === 'tableNumber' ? Number(value) : value,
    }));
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const payload = { ...form, tableNumber: Number(form.tableNumber) };
      const token = localStorage.getItem('customerToken');
      const res = await API.post('/api/bookings', payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConfirmedBooking(res.data.booking);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setForm({
      date: getTodayDate(),
      timeSlot: TIME_SLOTS[0],
      tableNumber: '',
      customerName: '',
      customerPhone: '',
      guestCount: 1,
    });
    setError(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('customerToken');
    localStorage.removeItem('customerName');
    navigate('/');
  };

  // Navbar
  const navbar = (
    <nav style={{ background: '#FFFFFF', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer',
          textDecoration: 'none' }} onClick={() => navigate('/')}>
          <UtensilsCrossed style={{ width: 22, height: 22, color: '#D85A30' }} />
          <span style={{ fontSize: 18, fontWeight: 700, color: '#1C1917' }}>TableMap</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {customerName && (
            <span style={{ fontSize: 13, color: '#78716C' }}>Welcome, {customerName}</span>
          )}
          <button onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: 6, background: 'none',
              border: 'none', padding: 0, cursor: 'pointer', fontSize: 13,
              color: '#78716C', fontFamily: 'inherit', transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#1C1917')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#78716C')}>
            <LogOut style={{ width: 16, height: 16 }} />
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );

  if (confirmedBooking) {
    return (
      <div style={{ minHeight: '100vh', background: '#FAFAF9' }}>
        {navbar}
        <main style={{ padding: '48px 16px' }}>
          <ConfirmationCard booking={confirmedBooking} onReset={handleReset} />
        </main>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF9' }}>
      {navbar}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px 16px' }}>
        {/* Back link */}
        <button
          onClick={() => navigate('/')}
          id="back-to-landing"
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            color: '#78716C', fontSize: '13px', marginBottom: '20px',
            background: 'none', border: 'none', padding: 0, cursor: 'pointer',
            fontFamily: 'inherit', transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#1C1917')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#78716C')}
        >
          <ArrowLeft style={{ width: 16, height: 16 }} />
          Back
        </button>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
            <div style={{ width: 44, height: 44, background: 'rgba(216,90,48,0.1)',
              borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UtensilsCrossed style={{ width: 22, height: 22, color: '#D85A30' }} />
            </div>
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#1C1917', margin: 0 }}>
            Reserve a Table
          </h1>
          <p style={{ color: '#78716C', fontSize: '14px', marginTop: '4px' }}>
            Book your perfect dining experience
          </p>
        </div>

        {/* 1:3 flex layout */}
        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {/* Booking form — 25% */}
          <div style={{ flex: '0 0 25%', minWidth: '280px' }}
            className="booking-form-col">
            <form
              onSubmit={handleSubmit}
              style={{
                background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px', padding: '24px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label htmlFor="date" style={lbl}>
                    <CalendarDays style={ico} /> Date
                  </label>
                  <input type="date" id="date" name="date" value={form.date}
                    onChange={handleChange} required style={inp} />
                </div>
                <div>
                  <label htmlFor="timeSlot" style={lbl}>
                    <Clock style={ico} /> Time Slot
                  </label>
                  <select id="timeSlot" name="timeSlot" value={form.timeSlot}
                    onChange={handleChange} required style={{ ...inp, cursor: 'pointer' }}>
                    {TIME_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="tableNumber" style={lbl}>
                    <UtensilsCrossed style={ico} /> Table
                  </label>
                  <select id="tableNumber" name="tableNumber" value={form.tableNumber}
                    onChange={handleChange} required style={{ ...inp, cursor: 'pointer' }}>
                    <option value="">Choose a table</option>
                    {TABLE_OPTIONS.map((n) => <option key={n} value={n}>TABLE {n}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="customerName" style={lbl}>
                    <User style={ico} /> Your Name
                  </label>
                  <input type="text" id="customerName" name="customerName"
                    value={form.customerName} onChange={handleChange} required
                    placeholder="Enter your full name" style={inp} />
                </div>
                <div>
                  <label htmlFor="customerPhone" style={lbl}>
                    <Phone style={ico} /> Phone Number
                  </label>
                  <input type="text" id="customerPhone" name="customerPhone"
                    value={form.customerPhone} onChange={handleChange} required
                    placeholder="Enter your phone number" style={inp} />
                </div>
                <div>
                  <label htmlFor="guestCount" style={lbl}>
                    <Users style={ico} /> Number of Guests
                  </label>
                  <input type="number" id="guestCount" name="guestCount"
                    value={form.guestCount} onChange={handleChange} required
                    min={1} style={inp} />
                </div>
              </div>

              <button type="submit" disabled={loading || !form.tableNumber}
                id="submit-booking"
                style={{
                  marginTop: '20px', width: '100%', height: '40px',
                  backgroundColor: '#D85A30', color: '#FFF', border: 'none',
                  borderRadius: '8px', fontSize: '14px', fontWeight: 600,
                  cursor: (loading || !form.tableNumber) ? 'not-allowed' : 'pointer',
                  opacity: (loading || !form.tableNumber) ? 0.5 : 1,
                  fontFamily: 'inherit', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: '8px', transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => { if (!loading && form.tableNumber) e.currentTarget.style.backgroundColor = '#c04e28'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#D85A30'; }}>
                {loading ? (
                  <><Loader2 style={{ width: 16, height: 16, animation: 'spin 1s linear infinite' }} /> Booking...</>
                ) : 'Reserve Table'}
              </button>

              {error && (
                <p style={{ color: '#E24B4A', fontSize: '14px', marginTop: '8px' }}>{error}</p>
              )}
            </form>
          </div>

          {/* Floor plan — 75% */}
          <div style={{ flex: '1 1 75%', minWidth: 0 }}
            className="floorplan-col">
            <img
              src={floorplan}
              alt="Restaurant Floor Plan"
              style={{
                width: '100%', objectFit: 'contain', maxHeight: '640px',
                borderRadius: '12px', border: '1px solid rgba(0,0,0,0.08)',
              }}
            />
            <p style={{ color: '#78716C', fontSize: '12px', marginTop: '8px', textAlign: 'center' }}>
              Floor plan is for reference only.
            </p>
          </div>
        </div>
      </main>

      {/* Responsive CSS */}
      <style>{`
        @media (max-width: 1023px) {
          .booking-form-col { flex: 0 0 100% !important; min-width: 0 !important; }
          .floorplan-col { flex: 0 0 100% !important; }
        }
      `}</style>
    </div>
  );
}

/* Shared styles */
const lbl = {
  display: 'flex', alignItems: 'center', gap: '6px',
  fontSize: '13px', fontWeight: 500, color: '#1C1917', marginBottom: '6px',
};
const ico = { width: 14, height: 14, color: '#78716C' };
const inp = {
  width: '100%', height: '40px', padding: '0 12px',
  border: '1px solid rgba(0,0,0,0.08)', borderRadius: '8px',
  fontSize: '13px', color: '#1C1917', background: '#FFFFFF',
  outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s',
};

export default CustomerBooking;
