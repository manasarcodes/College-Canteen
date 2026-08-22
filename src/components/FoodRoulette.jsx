import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Dices, Plus, Utensils, Award } from 'lucide-react';

export default function FoodRoulette({ menuItems, onAddToCart, onOpenCustomizer }) {
  // Select top 8 items for the wheel
  const wheelItems = menuItems.slice(0, 8);
  
  const [isSpinning, setIsSpinning] = useState(false);
  const [winnerItem, setWinnerItem] = useState(null);
  const [rotationDeg, setRotationDeg] = useState(0);

  const colors = [
    '#FF6B35', '#8B5CF6', '#10B981', '#FFB800', 
    '#EC4899', '#06B6D4', '#F97316', '#3B82F6'
  ];

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setWinnerItem(null);

    // Random rotations (between 5 and 10 full turns) + random slice angle
    const extraRotations = (5 + Math.floor(Math.random() * 5)) * 360;
    const sliceAngle = 360 / wheelItems.length;
    const selectedIndex = Math.floor(Math.random() * wheelItems.length);
    
    // Target angle where selectedIndex lands at top pointer (270 degrees)
    const targetDeg = extraRotations + (360 - (selectedIndex * sliceAngle) - (sliceAngle / 2));

    setRotationDeg(targetDeg);

    setTimeout(() => {
      setIsSpinning(false);
      const winner = wheelItems[selectedIndex];
      setWinnerItem(winner);

      // Trigger Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 4500); // matches CSS transition time
  };

  return (
    <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem 4rem 1.5rem', textAlign: 'center' }}>
      
      <div style={{ marginBottom: '2rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(255, 184, 0, 0.15)',
          color: '#FFB800',
          fontSize: '0.8rem',
          fontWeight: 800,
          padding: '4px 12px',
          borderRadius: 'var(--radius-full)',
          marginBottom: '0.5rem'
        }}>
          <Dices size={14} /> INDECISIVE FOODIE TOOL
        </div>
        
        <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#FFF' }}>
          Spin the <span style={{ color: 'var(--primary)' }}>Canteen Food Roulette</span>
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '6px' }}>
          Can't decide what to eat today? Let fate pick your meal!
        </p>
      </div>

      {/* Wheel Container */}
      <div style={{
        position: 'relative',
        width: '340px',
        height: '340px',
        margin: '0 auto 2.5rem auto'
      }}>

        {/* Top Fixed Pointer Arrow */}
        <div style={{
          position: 'absolute',
          top: '-16px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 20,
          width: 0,
          height: 0,
          borderLeft: '14px solid transparent',
          borderRight: '14px solid transparent',
          borderTop: '28px solid #FFB800',
          filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.5))'
        }} />

        {/* Rotating Wheel */}
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          border: '8px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 0 50px rgba(255, 107, 53, 0.25)',
          position: 'relative',
          overflow: 'hidden',
          transition: isSpinning ? 'transform 4.5s cubic-bezier(0.15, 0.99, 0.18, 0.99)' : 'none',
          transform: `rotate(${rotationDeg}deg)`
        }}>
          {wheelItems.map((item, index) => {
            const angle = (360 / wheelItems.length) * index;
            return (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  width: '50%',
                  height: '50%',
                  transformOrigin: '0% 100%',
                  transform: `rotate(${angle}deg)`,
                  background: colors[index % colors.length],
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingLeft: '25px'
                }}
              >
                <div style={{
                  transform: `rotate(45deg)`,
                  color: '#FFF',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  textShadow: '0 1px 4px rgba(0,0,0,0.6)',
                  textAlign: 'center',
                  width: '90px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>
                  {item.name.split(' ')[0]}
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Spin Button Badge */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: '#151821',
          border: '4px solid #FFB800',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
          zIndex: 10
        }}>
          <Utensils size={32} style={{ color: '#FFB800' }} />
        </div>

      </div>

      {/* Action Button */}
      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className="btn-primary animate-pulse-glow"
        style={{
          padding: '1rem 2.5rem',
          fontSize: '1.1rem',
          opacity: isSpinning ? 0.7 : 1,
          cursor: isSpinning ? 'not-allowed' : 'pointer'
        }}
      >
        <Dices size={22} />
        {isSpinning ? 'Spinning the Dish Wheel...' : 'SPIN FOR YOUR MEAL!'}
      </button>

      {/* Winner Result Modal / Panel */}
      {winnerItem && (
        <div className="glass-panel fade-in" style={{
          maxWidth: '480px',
          margin: '2.5rem auto 0 auto',
          padding: '1.75rem',
          borderRadius: 'var(--radius-lg)',
          border: '2px solid #FFB800',
          background: 'linear-gradient(135deg, rgba(255, 184, 0, 0.15), rgba(21, 24, 33, 0.95))'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#FFB800', fontWeight: 800, fontSize: '0.85rem', marginBottom: '0.75rem' }}>
            <Award size={18} /> IT'S A MATCH! FATE HAS SPOKEN
          </div>

          <img 
            src={winnerItem.image} 
            alt={winnerItem.name} 
            style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }} 
          />

          <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FFF' }}>
            {winnerItem.name}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px', marginBottom: '1rem' }}>
            {winnerItem.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFF' }}>
              ₹{winnerItem.price}
            </span>

            <button
              onClick={() => {
                if (winnerItem.customOptions?.length > 0) {
                  onOpenCustomizer(winnerItem);
                } else {
                  onAddToCart(winnerItem);
                }
              }}
              className="btn-primary"
            >
              <Plus size={18} /> Add Winner Dish to Cart
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
