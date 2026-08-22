import React from 'react';
import { 
  UtensilsCrossed, 
  ShoppingBag, 
  Dices, 
  Building2, 
  Clock, 
  Search,
  QrCode,
  Sparkles
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  cartItemsCount, 
  cartTotal, 
  toggleCart, 
  onOpenQRMoney,
  searchQuery,
  setSearchQuery,
  activeOrderCount
}) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      width: '100%',
      padding: '0.75rem 1.5rem',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      backgroundColor: 'rgba(13, 7, 20, 0.88)',
      borderBottom: '1px solid rgba(168, 85, 247, 0.25)'
    }}>
      <div style={{
        maxWidth: '1350px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        
        {/* Brand Logo & Live Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div 
            onClick={() => setActiveTab('menu')}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.75rem', 
              cursor: 'pointer' 
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #A855F7 0%, #F59E0B 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 22px rgba(168, 85, 247, 0.5)',
              color: '#FFF'
            }}>
              <UtensilsCrossed size={26} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ 
                  fontFamily: 'var(--font-heading)', 
                  fontWeight: 800, 
                  fontSize: '1.45rem',
                  letterSpacing: '-0.5px',
                  color: '#FFFFFF'
                }}>
                  SNPSU<span style={{ color: '#F59E0B' }}>Bites</span>
                </span>
                <span style={{
                  background: 'linear-gradient(90deg, rgba(168, 85, 247, 0.25), rgba(245, 158, 11, 0.25))',
                  color: '#F59E0B',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  border: '1px solid rgba(245, 158, 11, 0.4)'
                }}>CANTEEN</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Official SNPSU Campus Canteen & Express Delivery
              </p>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'rgba(16, 185, 129, 0.12)',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '0.75rem',
            color: '#10B981',
            fontWeight: 700,
            marginLeft: '0.5rem'
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#10B981',
              boxShadow: '0 0 10px #10B981'
            }} />
            Kitchen Active • Instant Express
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          background: 'rgba(27, 16, 45, 0.9)',
          padding: '4px',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--bg-glass-border)'
        }}>
          <button
            onClick={() => setActiveTab('menu')}
            style={{
              padding: '0.55rem 1.15rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeTab === 'menu' ? 'linear-gradient(135deg, #A855F7, #7C3AED)' : 'transparent',
              color: activeTab === 'menu' ? '#FFF' : 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-fast)'
            }}
          >
            <UtensilsCrossed size={16} />
            Menu
          </button>

          <button
            onClick={() => setActiveTab('preorder')}
            style={{
              padding: '0.55rem 1.15rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeTab === 'preorder' ? 'linear-gradient(135deg, #A855F7, #7C3AED)' : 'transparent',
              color: activeTab === 'preorder' ? '#FFF' : 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-fast)'
            }}
          >
            <Building2 size={16} />
            Classroom & Seating
          </button>

          <button
            onClick={() => setActiveTab('roulette')}
            style={{
              padding: '0.55rem 1.15rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeTab === 'roulette' ? 'linear-gradient(135deg, #A855F7, #7C3AED)' : 'transparent',
              color: activeTab === 'roulette' ? '#FFF' : 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-fast)'
            }}
          >
            <Dices size={16} />
            Food Roulette
          </button>

          <button
            onClick={() => setActiveTab('tracker')}
            style={{
              padding: '0.55rem 1.15rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeTab === 'tracker' ? 'linear-gradient(135deg, #A855F7, #7C3AED)' : 'transparent',
              color: activeTab === 'tracker' ? '#FFF' : 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              position: 'relative',
              transition: 'var(--transition-fast)'
            }}
          >
            <Clock size={16} />
            Kitchen Queue
            {activeOrderCount > 0 && (
              <span style={{
                background: '#F59E0B',
                color: '#0D0714',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                fontSize: '0.7rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {activeOrderCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Section: Search, QR Scanner & Cart */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          
          {/* Search Input */}
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
            <input 
              type="text"
              placeholder="Search burgers, rolls, coffee..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid var(--bg-glass-border)',
                borderRadius: 'var(--radius-full)',
                padding: '0.5rem 1rem 0.5rem 2.2rem',
                color: '#FFF',
                fontSize: '0.85rem',
                outline: 'none',
                width: '190px',
                transition: 'var(--transition-fast)'
              }}
            />
          </div>

          {/* Canteen QR Pay Button */}
          <button
            onClick={onOpenQRMoney}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              color: '#F59E0B',
              padding: '0.5rem 0.9rem',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.85rem',
              transition: 'var(--transition-fast)'
            }}
          >
            <QrCode size={16} />
            <span>UPI QR</span>
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={toggleCart}
            className="btn-primary"
            style={{ padding: '0.55rem 1.15rem' }}
          >
            <ShoppingBag size={18} />
            <span>Cart</span>
            {cartItemsCount > 0 && (
              <span style={{
                background: '#FFF',
                color: 'var(--primary)',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '0.75rem',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
              }}>
                {cartItemsCount}
              </span>
            )}
            {cartTotal > 0 && (
              <span style={{ fontSize: '0.85rem', opacity: 0.95, marginLeft: '2px' }}>
                • ₹{cartTotal}
              </span>
            )}
          </button>

        </div>

      </div>
    </header>
  );
}
