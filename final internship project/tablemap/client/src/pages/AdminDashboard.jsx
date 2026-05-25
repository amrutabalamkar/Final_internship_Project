import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarCheck, CheckCircle2, Users, XCircle,
  Filter, RotateCcw, Trash2, X, Loader2, LogOut
} from 'lucide-react';
import API from '../api/axios';
import floorplan from '../assets/floorplan.jpg';

function AdminDashboard() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [filterDate, setFilterDate] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const res = await API.get('/api/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error('Failed to fetch bookings');
    } finally {
      setLoadingBookings(false);
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];

  const stats = useMemo(() => {
    const todayConfirmed = bookings.filter(b =>
      b.date === todayStr && b.status === 'confirmed'
    );
    const todayAll = bookings.filter(b =>
      b.date === todayStr
    );
    const totalCancelled = bookings.filter(b =>
      b.status === 'cancelled'
    );

    return {
      todayBookings: todayAll.length,
      todayConfirmed: todayConfirmed.length,
      guestsToday: todayConfirmed.reduce((sum, b) => sum + b.guestCount, 0),
      totalCancelled: totalCancelled.length,
    };
  }, [bookings, todayStr]);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      if (filterDate && b.date !== filterDate) return false;
      if (filterStatus && b.status !== filterStatus) return false;
      return true;
    });
  }, [bookings, filterDate, filterStatus]);

  const clearFilters = () => { setFilterDate(''); setFilterStatus(''); };

  const handleCancel = async (id) => {
    setCancellingId(id);
    try {
      await API.patch(`/api/bookings/${id}/cancel`);
      setBookings(prev => prev.map(b =>
        b._id === id ? { ...b, status: 'cancelled' } : b
      ));
    } catch { console.error('Failed to cancel'); }
    finally { setCancellingId(null); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this booking?')) return;
    setDeletingId(id);
    try {
      await API.delete(`/api/bookings/${id}`);
      setBookings(prev => prev.filter(b => b._id !== id));
    } catch { console.error('Failed to delete'); }
    finally { setDeletingId(null); }
  };

  const handleLogout = () => { localStorage.removeItem('token'); navigate('/'); };

  const statCards = [
    { label: "Today's Bookings", value: stats.todayBookings,
      icon: CalendarCheck, iconColor: '#D85A30', bgColor: 'rgba(216,90,48,0.1)' },
    { label: 'Confirmed Today', value: stats.todayConfirmed,
      icon: CheckCircle2, iconColor: '#639922', bgColor: 'rgba(99,153,34,0.1)' },
    { label: 'Guests Today', value: stats.guestsToday,
      icon: Users, iconColor: '#639922', bgColor: 'rgba(99,153,34,0.1)' },
    { label: 'Total Cancelled', value: stats.totalCancelled,
      icon: XCircle, iconColor: '#E24B4A', bgColor: 'rgba(226,75,74,0.1)' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <span className="text-xl font-bold text-text-primary">TableMap</span>
            <button onClick={handleLogout} id="logout-button"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors duration-200 cursor-pointer">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <h1 className="text-2xl font-bold text-text-primary mb-6">Dashboard</h1>

        {/* Stats — 4 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="bg-surface border border-border rounded-xl p-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: card.bgColor }}>
                    <Icon className="w-5 h-5" style={{ color: card.iconColor }} />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">{card.label}</p>
                    <p className="text-2xl font-bold text-text-primary">{card.value}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floor Plan */}
        <div className="bg-surface border border-border rounded-xl p-4 mb-6">
          <h2 className="text-lg font-semibold text-text-primary mb-3">Floor Plan</h2>
          <img src={floorplan} alt="Restaurant Floor Plan"
            style={{ width:'100%', objectFit:'contain', maxHeight:'480px', borderRadius:'12px', border:'1px solid rgba(0,0,0,0.08)' }} />
        </div>

        {/* Filters */}
        <div className="bg-surface border border-border rounded-xl p-4 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-2 text-text-muted">
              <Filter className="w-4 h-4" /><span className="text-sm font-medium">Filters</span>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-1">
              <input type="date" id="filter-date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)}
                className="h-9 px-3 border border-border rounded-lg text-sm text-text-primary bg-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200" />
              <select id="filter-status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
                className="h-9 px-3 border border-border rounded-lg text-sm text-text-primary bg-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 cursor-pointer">
                <option value="">All Status</option>
                <option value="confirmed">Confirmed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              {(filterDate || filterStatus) && (
                <button onClick={clearFilters} id="clear-filters"
                  className="flex items-center gap-1.5 h-9 px-3 text-sm text-text-muted hover:text-text-primary transition-colors duration-200 cursor-pointer">
                  <RotateCcw className="w-3.5 h-3.5" /> Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-surface border border-border rounded-xl overflow-hidden">
          <div className="p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary">Bookings</h2>
          </div>
          <div className="overflow-x-auto">
            {loadingBookings ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 text-primary animate-spin" />
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="text-center py-12">
                <CalendarCheck className="w-12 h-12 text-border mx-auto mb-3" />
                <p className="text-text-muted">No bookings found</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-background/50">
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Ref Code</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Table</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Customer</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Phone</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Date</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Time Slot</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Guests</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-text-muted">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b) => (
                    <tr key={b._id} className="border-b border-border last:border-b-0 hover:bg-background/30 transition-colors">
                      <td className="px-4 py-3 font-mono text-text-muted text-xs">{b.referenceCode}</td>
                      <td className="px-4 py-3 text-text-primary">TABLE {b.tableNumber}</td>
                      <td className="px-4 py-3 text-text-primary font-medium">{b.customerName}</td>
                      <td className="px-4 py-3 text-text-muted">{b.customerPhone}</td>
                      <td className="px-4 py-3 text-text-primary">{b.date}</td>
                      <td className="px-4 py-3 text-text-primary whitespace-nowrap">{b.timeSlot}</td>
                      <td className="px-4 py-3 text-text-primary text-center">{b.guestCount}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${b.status === 'confirmed' ? 'bg-confirmed/10 text-confirmed' : 'bg-cancelled/10 text-cancelled'}`}>
                          {b.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {b.status === 'confirmed' && (
                            <button onClick={() => handleCancel(b._id)} disabled={cancellingId === b._id}
                              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-primary border border-primary/30 rounded-md hover:bg-primary/5 disabled:opacity-50 transition-colors duration-200 cursor-pointer whitespace-nowrap">
                              {cancellingId === b._id ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-3 h-3" />} Cancel
                            </button>
                          )}
                          <button onClick={() => handleDelete(b._id)} disabled={deletingId === b._id}
                            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-danger border border-danger/30 rounded-md hover:bg-danger/5 disabled:opacity-50 transition-colors duration-200 cursor-pointer whitespace-nowrap">
                            {deletingId === b._id ? <Loader2 className="w-3 h-3 animate-spin" /> : <Trash2 className="w-3 h-3" />} Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
