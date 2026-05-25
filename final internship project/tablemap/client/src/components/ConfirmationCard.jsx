import { CheckCircle, RotateCcw } from 'lucide-react';

function ConfirmationCard({ booking, onReset }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-8 max-w-md mx-auto text-center">
      <div className="flex justify-center mb-4">
        <CheckCircle className="w-16 h-16 text-confirmed" />
      </div>

      <h2 className="text-2xl font-bold text-text-primary mb-2">Booking Confirmed</h2>
      <p className="text-text-muted mb-6">Your table has been reserved successfully</p>

      <div className="bg-background rounded-lg p-4 mb-6">
        <p className="text-sm text-text-muted mb-1">Reference Code</p>
        <p className="text-2xl font-bold text-primary font-mono tracking-wider">
          {booking.referenceCode}
        </p>
      </div>

      <div className="space-y-3 text-left mb-8">
        <div className="flex justify-between py-2 border-b border-border">
          <span className="text-text-muted text-sm">Table</span>
          <span className="text-sm font-medium text-text-primary">
            TABLE {booking.tableNumber}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-border">
          <span className="text-text-muted text-sm">Date</span>
          <span className="text-sm font-medium text-text-primary">{booking.date}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-border">
          <span className="text-text-muted text-sm">Time</span>
          <span className="text-sm font-medium text-text-primary">{booking.timeSlot}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-border">
          <span className="text-text-muted text-sm">Guests</span>
          <span className="text-sm font-medium text-text-primary">{booking.guestCount}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-text-muted text-sm">Customer</span>
          <span className="text-sm font-medium text-text-primary">{booking.customerName}</span>
        </div>
      </div>

      <button
        onClick={onReset}
        id="make-another-booking"
        className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-primary text-white
                   rounded-lg font-medium hover:bg-primary-hover transition-colors duration-200 cursor-pointer"
      >
        <RotateCcw className="w-4 h-4" />
        Make Another Booking
      </button>
    </div>
  );
}

export default ConfirmationCard;
