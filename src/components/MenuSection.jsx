import React, { useState } from 'react';
import { CATEGORIES } from '../data/menu';
import FoodCard from './FoodCard';
import { 
  Sparkles, 
  Coffee, 
  Utensils, 
  Soup, 
  Pizza, 
  Wine, 
  IceCream, 
  Flame,
  Check,
  Zap,
  Star
} from 'lucide-react';

const ICON_MAP = {
  Utensils: Utensils,
  Coffee: Coffee,
  Soup: Soup,
  Pizza: Pizza,
  Wine: Wine,
  IceCream: IceCream,
  Sparkles: Sparkles
};

export default function MenuSection({ 
  menuItems, 
  onAddToCart, 
  onOpenCustomizer, 
  searchQuery,
  setActiveTab
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [bestsellersOnly, setBestsellersOnly] = useState(false);

  // Filter items
  const filteredItems = menuItems.filter(item => {
    // Category check
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    // Search query check
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      if (!matchName && !matchDesc) return false;
    }
    // Veg filter
    if (vegOnly && !item.isVeg) return false;
    // Bestseller filter
    if (bestsellersOnly && !item.isBestSeller && !item.isTrending) return false;

    return true;
  });

  return (
    <section style={{ maxWidth: '1350px', margin: '0 auto', padding: '1.5rem 1.5rem 3rem 1.5rem' }}>
      
      {/* Hero Offer Banner */}
      <div className="glass-panel fade-in" style={{
        padding: '2.25rem 2.5rem',
        borderRadius: 'var(--radius-lg)',
        marginBottom: '2.25rem',
        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25) 0%, rgba(245, 158, 11, 0.2) 100%)',
        border: '1px solid rgba(168, 85, 247, 0.35)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1.5rem',
        position: 'relative',
        boxShadow: '0 15px 45px rgba(168, 85, 247, 0.2)'
      }}>
        <div style={{ maxWidth: '680px', zIndex: 2 }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '0.85rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'linear-gradient(135deg, #A855F7, #EC4899)',
              color: '#FFF',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              boxShadow: '0 2px 12px rgba(168, 85, 247, 0.5)'
            }}>
              <Zap size={14} /> FLASH CANTEEN EXPRESS
            </div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(245, 158, 11, 0.2)',
              color: '#F59E0B',
              fontSize: '0.75rem',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(245, 158, 11, 0.4)'
            }}>
              <Star size={12} fill="#F59E0B" /> 4.9 RATED
            </div>
          </div>

          <h1 style={{
            fontSize: '2.15rem',
            fontWeight: 800,
            color: '#FFF',
            lineHeight: 1.25,
            marginBottom: '0.65rem'
          }}>
            SNPSU Campus Food Hub: <span style={{ color: '#F59E0B' }}>Classroom Delivery</span> & Quick Canteen Order!
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.5 }}>
            Select your classroom building to deliver during lecture breaks or scan UPI QR code at counter checkout. Use coupon <strong style={{ color: '#FFF' }}>CAMPUS20</strong> for 20% off!
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.85rem', zIndex: 2 }}>
          <button 
            onClick={() => setActiveTab('roulette')}
            className="btn-primary"
            style={{ padding: '0.85rem 1.65rem', fontSize: '0.95rem' }}
          >
            🎰 Food Roulette Spinner
          </button>
          <button 
            onClick={() => setActiveTab('preorder')}
            className="btn-secondary"
            style={{ padding: '0.85rem 1.45rem', fontSize: '0.95rem' }}
          >
            🏫 Classroom Express
          </button>
        </div>
      </div>

      {/* Category Pills Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.75rem'
      }}>
        
        {/* Categories */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          overflowX: 'auto',
          paddingBottom: '4px',
          maxWidth: '100%'
        }}>
          {CATEGORIES.map(cat => {
            const IconComponent = ICON_MAP[cat.icon] || Utensils;
            const isActive = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '0.65rem 1.25rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--primary)' : 'var(--bg-glass-border)',
                  background: isActive ? 'linear-gradient(135deg, #A855F7, #7C3AED)' : 'var(--bg-glass)',
                  color: isActive ? '#FFF' : 'var(--text-muted)',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  whiteSpace: 'nowrap',
                  transition: 'var(--transition-fast)',
                  boxShadow: isActive ? '0 4px 18px var(--primary-glow)' : 'none'
                }}
              >
                <IconComponent size={16} />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Filters (Veg toggle, Bestsellers toggle) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          {/* Veg Only Toggle */}
          <button
            onClick={() => setVegOnly(!vegOnly)}
            style={{
              padding: '0.55rem 1.1rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid',
              borderColor: vegOnly ? 'var(--accent-green)' : 'var(--bg-glass-border)',
              background: vegOnly ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.04)',
              color: vegOnly ? 'var(--accent-green)' : 'var(--text-muted)',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-fast)'
            }}
          >
            <div className="badge-veg" style={{ border: '1.5px solid var(--accent-green)' }}>
              <div className="badge-veg-dot" />
            </div>
            Veg Only
            {vegOnly && <Check size={14} />}
          </button>

          {/* Trending / Bestseller Toggle */}
          <button
            onClick={() => setBestsellersOnly(!bestsellersOnly)}
            style={{
              padding: '0.55rem 1.1rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid',
              borderColor: bestsellersOnly ? '#F59E0B' : 'var(--bg-glass-border)',
              background: bestsellersOnly ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255,255,255,0.04)',
              color: bestsellersOnly ? '#F59E0B' : 'var(--text-muted)',
              fontSize: '0.82rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'var(--transition-fast)'
            }}
          >
            <Flame size={14} />
            Top Rated
            {bestsellersOnly && <Check size={14} />}
          </button>
        </div>

      </div>

      {/* Food Grid Section */}
      {filteredItems.length === 0 ? (
        <div className="glass-panel" style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          borderRadius: 'var(--radius-lg)'
        }}>
          <Utensils size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
          <h3 style={{ fontSize: '1.25rem', color: '#FFF', marginBottom: '0.5rem' }}>No dishes found!</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Try clearing your search query or switching category filters.
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredItems.map(item => (
            <FoodCard 
              key={item.id} 
              item={item} 
              onAddToCart={onAddToCart} 
              onOpenCustomizer={onOpenCustomizer} 
            />
          ))}
        </div>
      )}

    </section>
  );
}
