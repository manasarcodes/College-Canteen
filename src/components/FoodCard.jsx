import React from 'react';
import { Star, Clock, Flame, Plus, SlidersHorizontal, Sparkles } from 'lucide-react';

export default function FoodCard({ item, onAddToCart, onOpenCustomizer }) {
  const hasOptions = item.customOptions && item.customOptions.length > 0;

  return (
    <div className="glass-panel-interactive fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Top Image Container */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '195px',
        overflow: 'hidden'
      }}>
        <img 
          src={item.image} 
          alt={item.name} 
          className="img-float"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        
        {/* Overlay Badges */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          display: 'flex',
          gap: '6px',
          alignItems: 'center'
        }}>
          {/* Veg Badge */}
          <div className="badge-veg" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}>
            <div className="badge-veg-dot" />
          </div>

          {/* Bestseller / Trending badge */}
          {item.isBestSeller && (
            <span className="badge-hot">
              <Sparkles size={12} /> BESTSELLER
            </span>
          )}
          {item.isTrending && !item.isBestSeller && (
            <span className="badge-hot" style={{ background: 'linear-gradient(135deg, #8B5CF6, #EC4899)' }}>
              🔥 TRENDING
            </span>
          )}
        </div>

        {/* Prep Time Badge */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '12px',
          background: 'rgba(13, 7, 20, 0.9)',
          backdropFilter: 'blur(8px)',
          color: '#F8FAFC',
          fontWeight: 700,
          fontSize: '0.75rem',
          padding: '3px 9px',
          borderRadius: 'var(--radius-full)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <Clock size={13} style={{ color: '#F59E0B' }} />
          {item.preparationTime}
        </div>
      </div>

      {/* Card Content Details */}
      <div style={{
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1,
        justifyContent: 'space-between',
        gap: '0.85rem'
      }}>
        
        <div>
          {/* Title & Rating */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
            <h3 style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.3
            }}>
              {item.name}
            </h3>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(38, 23, 62, 0.9)',
              border: '1px solid rgba(245, 158, 11, 0.6)',
              color: '#FFB800',
              padding: '3px 8px',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 800,
              flexShrink: 0
            }}>
              <Star size={13} fill="#FFB800" color="#FFB800" />
              {item.rating}
            </div>
          </div>

          {/* Description */}
          <p style={{
            color: '#E2E8F0',
            fontSize: '0.86rem',
            fontWeight: 500,
            lineHeight: 1.45,
            marginTop: '8px',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {item.description}
          </p>
        </div>

        {/* Spicy & Calories Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.78rem', color: '#CBD5E1', fontWeight: 600 }}>
          {item.spicyLevel > 0 && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '3px', 
              background: 'rgba(236, 72, 153, 0.15)',
              border: '1px solid rgba(236, 72, 153, 0.35)',
              padding: '2px 8px',
              borderRadius: '6px',
              color: '#F472B6',
              fontWeight: 700
            }}>
              {[...Array(item.spicyLevel)].map((_, i) => (
                <Flame key={i} size={12} fill="#EC4899" />
              ))}
              <span>Spicy</span>
            </div>
          )}
          <span>•</span>
          <span style={{ color: '#F1F5F9' }}>{item.calories}</span>
        </div>

        {/* Pricing & Add Button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 'auto',
          paddingTop: '0.65rem',
          borderTop: '1px dashed rgba(255, 255, 255, 0.12)'
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span style={{
              fontSize: '1.35rem',
              fontWeight: 800,
              color: '#FFB800',
              fontFamily: 'var(--font-heading)'
            }}>
              ₹{item.price}
            </span>
            {item.originalPrice > item.price && (
              <span style={{
                fontSize: '0.9rem',
                color: '#94A3B8',
                fontWeight: 600,
                textDecoration: 'line-through'
              }}>
                ₹{item.originalPrice}
              </span>
            )}
          </div>

          {hasOptions ? (
            <button
              onClick={() => onOpenCustomizer(item)}
              style={{
                background: 'rgba(168, 85, 247, 0.18)',
                color: '#E9D5FF',
                border: '1px solid rgba(168, 85, 247, 0.45)',
                padding: '0.48rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--primary)';
                e.currentTarget.style.color = '#FFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(168, 85, 247, 0.18)';
                e.currentTarget.style.color = '#E9D5FF';
              }}
            >
              <SlidersHorizontal size={14} />
              Customize
            </button>
          ) : (
            <button
              onClick={() => onAddToCart(item)}
              className="btn-primary"
              style={{
                padding: '0.48rem 1.05rem',
                fontSize: '0.82rem'
              }}
            >
              <Plus size={16} />
              Add
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
