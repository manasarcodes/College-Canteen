import React, { useState } from 'react';
import { STUDENT_PROFILE } from '../data/menu';
import { 
  Wallet, 
  CreditCard, 
  PlusCircle, 
  History, 
  Sparkles, 
  QrCode, 
  TrendingUp, 
  CheckCircle2, 
  ShieldCheck,
  UserCheck
} from 'lucide-react';

export default function WalletCard({ studentBalance, onTopUpBalance }) {
  const [topUpAmount, setTopUpAmount] = useState(250);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleTopUp = (amount) => {
    onTopUpBalance(amount);
    setShowSuccessModal(true);
    setTimeout(() => setShowSuccessModal(false), 3000);
  };

  const sampleTransactions = [
    { id: 'tx-101', title: 'Triple Cheese Burger + Cold Coffee', date: 'Today, 11:15 AM', amount: -200, type: 'canteen' },
    { id: 'tx-102', title: 'Wallet Top-Up via UPI', date: 'Yesterday, 04:30 PM', amount: 500, type: 'topup' },
    { id: 'tx-103', title: 'Classroom Delivery: Masala Dosa', date: '20 Aug, 10:45 AM', amount: -70, type: 'canteen' },
    { id: 'tx-104', title: 'Belgian Waffle Special', date: '19 Aug, 03:20 PM', amount: -110, type: 'canteen' }
  ];

  return (
    <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem 4rem 1.5rem' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFF', marginBottom: '0.5rem' }}>
          Student Digital <span style={{ color: '#FFB800' }}>Canteen Wallet</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Seamless RFID student card integration with instant top-up & auto checkout
        </p>
      </div>

      {showSuccessModal && (
        <div style={{
          maxWidth: '600px',
          margin: '0 auto 1.5rem auto',
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid #10B981',
          color: '#10B981',
          padding: '1rem',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          justifyContent: 'center',
          fontWeight: 700
        }}>
          <CheckCircle2 size={20} />
          Wallet successfully topped up! New Balance: ₹{studentBalance}
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem'
      }}>
        
        {/* Left: Holographic Student Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Card Container */}
          <div style={{
            background: 'linear-gradient(135deg, #1E2230 0%, #11131A 100%)',
            border: '1px solid rgba(255, 184, 0, 0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.75rem',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 15px 40px rgba(0,0,0,0.5)'
          }}>
            
            {/* Hologram Accent */}
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255, 184, 0, 0.25) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />

            {/* Top Row: College Brand & RFID Icon */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <span style={{ fontSize: '0.7rem', color: '#60A5FA', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  SNPSU CANTEEN • EXPRESS PASS
                </span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFF' }}>
                  SNPSU Smart Student RFID ID
                </h3>
              </div>
              <ShieldCheck size={28} style={{ color: '#FFB800' }} />
            </div>

            {/* Profile Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <img 
                src={STUDENT_PROFILE.avatar} 
                alt={STUDENT_PROFILE.name} 
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid #FFB800'
                }}
              />
              <div>
                <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFF' }}>
                  {STUDENT_PROFILE.name}
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                  {STUDENT_PROFILE.department} • {STUDENT_PROFILE.year}
                </p>
                <span style={{
                  display: 'inline-block',
                  background: 'rgba(255,255,255,0.08)',
                  color: '#FFF',
                  fontSize: '0.72rem',
                  fontFamily: 'monospace',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  marginTop: '4px'
                }}>
                  {STUDENT_PROFILE.idNumber}
                </span>
              </div>
            </div>

            {/* Balance Row */}
            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 600 }}>
                  AVAILABLE CANTEEN BALANCE
                </span>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#FFF', fontFamily: 'var(--font-heading)' }}>
                  ₹{studentBalance.toFixed(2)}
                </div>
              </div>

              <div style={{
                background: 'rgba(255, 184, 0, 0.15)',
                color: '#FFB800',
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <Sparkles size={14} /> 320 Reward Points
              </div>
            </div>

          </div>

          {/* Quick Top-Up Widget */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFF', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PlusCircle size={18} style={{ color: 'var(--primary)' }} /> Quick Top-Up Balance
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
              {[100, 250, 500, 1000].map(amt => (
                <button
                  key={amt}
                  onClick={() => setTopUpAmount(amt)}
                  style={{
                    padding: '0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid',
                    borderColor: topUpAmount === amt ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                    background: topUpAmount === amt ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                    color: '#FFF',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer'
                  }}
                >
                  +₹{amt}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleTopUp(topUpAmount)}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              Add ₹{topUpAmount} via UPI / NetBanking
            </button>
          </div>

        </div>

        {/* Right: Transaction History */}
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column' }}>
          
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#FFF', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <History size={18} style={{ color: '#FFB800' }} /> Canteen Spending History
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {sampleTransactions.map(tx => {
              const isCredit = tx.amount > 0;
              return (
                <div
                  key={tx.id}
                  style={{
                    padding: '0.9rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <h5 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFF' }}>
                      {tx.title}
                    </h5>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {tx.date}
                    </span>
                  </div>

                  <span style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 800,
                    fontSize: '1rem',
                    color: isCredit ? '#10B981' : '#FFF'
                  }}>
                    {isCredit ? `+₹${tx.amount}` : `-₹${Math.abs(tx.amount)}`}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{
            marginTop: 'auto',
            paddingTop: '1.25rem',
            textAlign: 'center',
            borderTop: '1px solid rgba(255,255,255,0.08)'
          }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              🔒 Protected by 256-bit Encrypted Student RFID Authentication
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}
