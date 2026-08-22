import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Building2, 
  Armchair, 
  Tag, 
  QrCode, 
  CreditCard, 
  ArrowRight
} from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  classroomBooking,
  reservedTable,
  onOpenQRMoney,
  onPlaceOrder,
  setActiveTab
}) {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('qr'); // 'qr' or 'upi'
  const [isProcessing, setIsProcessing] = useState(false);

  // Calculations
  const subtotal = cart.reduce((acc, curr) => acc + curr.totalPrice, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const taxAmount = Math.round((subtotal - discountAmount) * 0.05); // 5% GST
  const grandTotal = Math.max(0, subtotal - discountAmount + taxAmount);

  const applyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    if (promoCode.trim().toUpperCase() === 'CAMPUS20') {
      setDiscountPercent(20);
      setPromoSuccess('CAMPUS20 applied! 20% discount unlocked 🎉');
    } else {
      setPromoError('Invalid coupon code. Try CAMPUS20');
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    if (paymentMethod === 'qr') {
      onOpenQRMoney(grandTotal);
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      // Trigger Confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 }
      });

      const orderData = {
        id: `ord-${Date.now()}`,
        tokenNumber: `CB-${Math.floor(1000 + Math.random() * 9000)}`,
        items: [...cart],
        subtotal,
        discountAmount,
        taxAmount,
        totalAmount: grandTotal,
        classroomBooking,
        reservedTable,
        paymentMethod: 'UPI',
        status: 'received',
        timePlaced: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      onPlaceOrder(orderData, grandTotal);
      setIsProcessing(false);
      onClose();
      setActiveTab('tracker');
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      display: 'flex',
      justifyContent: 'flex-end',
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)'
    }}>
      
      <div className="glass-panel fade-in" style={{
        width: '100%',
        maxWidth: '460px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 0,
        borderLeft: '1px solid rgba(255, 107, 53, 0.3)'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={22} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFF' }}>
              Your Food Cart ({cart.reduce((acc, c) => acc + c.quantity, 0)})
            </h3>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: 'none',
              color: '#FFF',
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Location / Seating Delivery Banner */}
        <div style={{ padding: '0.75rem 1.5rem', background: 'rgba(255, 107, 53, 0.1)' }}>
          {classroomBooking ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700 }}>
              <Building2 size={16} />
              Classroom Express: {classroomBooking.building.code} • Room {classroomBooking.roomNumber} ({classroomBooking.slot.time})
            </div>
          ) : reservedTable ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: '#FFB800', fontWeight: 700 }}>
              <Armchair size={16} />
              Canteen Reserved: {reservedTable.name} ({reservedTable.location})
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              <span>📍 Standard Canteen Counter Pickup</span>
            </div>
          )}
        </div>

        {/* Cart Item List */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
              <ShoppingBag size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <p style={{ fontSize: '1rem', fontWeight: 600 }}>Your cart is empty!</p>
              <p style={{ fontSize: '0.82rem', marginTop: '4px' }}>Add your favorite canteen snacks to get started.</p>
            </div>
          ) : (
            cart.map((cartItem, index) => (
              <div 
                key={index}
                style={{
                  padding: '1rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  gap: '1rem',
                  position: 'relative'
                }}
              >
                <img 
                  src={cartItem.item.image} 
                  alt={cartItem.item.name} 
                  style={{ width: '64px', height: '64px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} 
                />

                <div style={{ flexGrow: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF' }}>
                      {cartItem.item.name}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(index)}
                      style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '2px' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {cartItem.selectedOptions?.length > 0 && (
                    <p style={{ fontSize: '0.75rem', color: 'var(--primary)', marginTop: '2px' }}>
                      + {cartItem.selectedOptions.map(o => o.name).join(', ')}
                    </p>
                  )}

                  {cartItem.specialInstructions && (
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '2px' }}>
                      "{cartItem.specialInstructions}"
                    </p>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <span style={{ fontWeight: 800, color: '#FFF', fontSize: '0.95rem' }}>
                      ₹{cartItem.totalPrice}
                    </span>

                    {/* Quantity controls */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      padding: '2px 6px',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      <button
                        onClick={() => onUpdateQuantity(index, cartItem.quantity - 1)}
                        style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}
                      >
                        <Minus size={14} />
                      </button>
                      <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#FFF', width: '18px', textAlign: 'center' }}>
                        {cartItem.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(index, cartItem.quantity + 1)}
                        style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            background: 'rgba(15, 23, 42, 0.95)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem'
          }}>
            
            {/* Promo Code Input */}
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ position: 'relative', flexGrow: 1 }}>
                <Tag size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="text"
                  placeholder="Promo Code (CAMPUS20)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--bg-glass-border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.5rem 0.5rem 0.5rem 2.2rem',
                    color: '#FFF',
                    fontSize: '0.82rem',
                    outline: 'none'
                  }}
                />
              </div>
              <button
                onClick={applyPromo}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#FFF',
                  border: '1px solid var(--bg-glass-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0 0.9rem',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                Apply
              </button>
            </div>

            {promoSuccess && (
              <p style={{ color: '#10B981', fontSize: '0.75rem', fontWeight: 600 }}>{promoSuccess}</p>
            )}
            {promoError && (
              <p style={{ color: '#EF4444', fontSize: '0.75rem', fontWeight: 600 }}>{promoError}</p>
            )}

            {/* Bill Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span style={{ color: '#FFF' }}>₹{subtotal}</span>
              </div>

              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10B981' }}>
                  <span>Discount (20%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Canteen Taxes & Charges (5%)</span>
                <span style={{ color: '#FFF' }}>₹{taxAmount}</span>
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.15rem',
                fontWeight: 800,
                color: '#FFF',
                paddingTop: '6px',
                borderTop: '1px dashed rgba(255,255,255,0.1)'
              }}>
                <span>Total Amount</span>
                <span style={{ color: '#FFB800' }}>₹{grandTotal}</span>
              </div>
            </div>

            {/* Payment Method Selector (QR Scanner / Instant UPI ID) */}
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: '6px' }}>
                CHOOSE PAYMENT METHOD
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button
                  onClick={() => setPaymentMethod('qr')}
                  style={{
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid',
                    borderColor: paymentMethod === 'qr' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                    background: paymentMethod === 'qr' ? 'rgba(255, 107, 53, 0.18)' : 'transparent',
                    color: paymentMethod === 'qr' ? '#FFF' : 'var(--text-muted)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <QrCode size={16} style={{ color: 'var(--primary)' }} /> Scan Canteen QR Code
                </button>

                <button
                  onClick={() => setPaymentMethod('upi')}
                  style={{
                    padding: '0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid',
                    borderColor: paymentMethod === 'upi' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                    background: paymentMethod === 'upi' ? 'rgba(255, 107, 53, 0.18)' : 'transparent',
                    color: paymentMethod === 'upi' ? '#FFF' : 'var(--text-muted)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <CreditCard size={16} style={{ color: '#FFB800' }} /> Instant UPI / GPay
                </button>
              </div>
            </div>

            {/* Submit Checkout Button */}
            <button
              onClick={handleCheckout}
              disabled={isProcessing}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '1rem' }}
            >
              {isProcessing ? 'Processing Payment...' : paymentMethod === 'qr' ? `Scan & Pay ₹${grandTotal}` : `Pay ₹${grandTotal} via UPI`}
              {!isProcessing && <ArrowRight size={18} />}
            </button>

          </div>
        )}
        

      </div>
    </div>
  );
}
