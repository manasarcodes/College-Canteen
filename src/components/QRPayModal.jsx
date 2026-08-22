import React, { useState } from 'react';
import { QrCode, Smartphone, CheckCircle2, X, ShieldCheck, Copy, Check } from 'lucide-react';

export default function QRPayModal({ isOpen, onClose, totalAmount, onConfirmPayment }) {
  if (!isOpen) return null;

  const [isCopied, setIsCopied] = useState(false);
  const [upiId] = useState('snpsu.canteen@upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCopyUPI = () => {
    navigator.clipboard?.writeText(upiId);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleCompletePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onConfirmPayment();
      onClose();
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 150,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      backgroundColor: 'rgba(15, 23, 42, 0.85)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)'
    }}>
      
      <div className="glass-panel fade-in" style={{
        width: '100%',
        maxWidth: '440px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(255, 107, 53, 0.4)',
        boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
        padding: '1.75rem',
        textAlign: 'center',
        position: 'relative'
      }}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            background: 'rgba(255,255,255,0.08)',
            border: 'none',
            color: '#FFF',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={16} />
        </button>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(255, 107, 53, 0.15)',
          color: 'var(--primary)',
          fontSize: '0.78rem',
          fontWeight: 800,
          padding: '4px 12px',
          borderRadius: 'var(--radius-full)',
          marginBottom: '0.75rem'
        }}>
          <Smartphone size={14} /> INSTANT SCAN & PAY
        </div>

        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFF' }}>
          SNPSU Canteen UPI QR
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
          Scan using GPay, PhonePe, Paytm, or any UPI app
        </p>

        {/* QR Code Container */}
        <div style={{
          background: '#FFFFFF',
          padding: '1.25rem',
          borderRadius: 'var(--radius-md)',
          width: '210px',
          height: '210px',
          margin: '1.25rem auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
          position: 'relative'
        }}>
          {/* Simulated QR Code Pattern */}
          <div style={{
            width: '100%',
            height: '100%',
            backgroundImage: `radial-gradient(#0F172A 2px, transparent 2px)`,
            backgroundSize: '10px 10px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '4px solid #0F172A'
          }}>
            <div style={{
              background: '#0F172A',
              color: '#FFF',
              padding: '6px 10px',
              borderRadius: '6px',
              fontWeight: 800,
              fontSize: '0.75rem'
            }}>
              SNPSU QR
            </div>
          </div>
        </div>

        {/* Amount to Pay */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>
            Payable Amount
          </span>
          <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FFB800' }}>
            ₹{totalAmount}
          </span>
        </div>

        {/* UPI ID Copy Row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '0.6rem 0.9rem',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '1.25rem'
        }}>
          <span style={{ color: '#FFF', fontSize: '0.85rem', fontFamily: 'monospace' }}>
            {upiId}
          </span>
          <button
            onClick={handleCopyUPI}
            style={{
              background: 'none',
              border: 'none',
              color: isCopied ? '#10B981' : 'var(--primary)',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {isCopied ? <Check size={14} /> : <Copy size={14} />}
            {isCopied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Confirm Payment Done Button */}
        <button
          onClick={handleCompletePay}
          disabled={isProcessing}
          className="btn-primary"
          style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}
        >
          {isProcessing ? 'Verifying Payment...' : 'I Have Paid via Scanner / UPI'}
        </button>

      </div>
    </div>
  );
}
