import React, { useState } from 'react';
import { X, Plus, Minus, Check, MessageSquare, Flame } from 'lucide-react';

export default function CustomizerModal({ item, onClose, onConfirm }) {
  if (!item) return null;

  const [selectedOptions, setSelectedOptions] = useState([]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Toggle option selection
  const toggleOption = (opt) => {
    if (selectedOptions.some(o => o.name === opt.name)) {
      setSelectedOptions(selectedOptions.filter(o => o.name !== opt.name));
    } else {
      setSelectedOptions([...selectedOptions, opt]);
    }
  };

  // Calculate dynamic price per unit
  const optionsTotal = selectedOptions.reduce((acc, curr) => acc + curr.price, 0);
  const unitPrice = item.price + optionsTotal;
  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    onConfirm({
      item,
      selectedOptions,
      specialInstructions,
      quantity,
      unitPrice,
      totalPrice
    });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      backgroundColor: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)'
    }}>
      
      <div className="glass-panel fade-in" style={{
        width: '100%',
        maxWidth: '520px',
        maxHeight: '90vh',
        overflowY: 'auto',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(255, 107, 53, 0.3)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        
        {/* Header Image & Close Button */}
        <div style={{ position: 'relative', width: '100%', height: '180px' }}>
          <img 
            src={item.image} 
            alt={item.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(21, 24, 33, 1) 0%, transparent 80%)'
          }} />

          <button 
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#FFF',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFF' }}>
              {item.name}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '4px' }}>
              {item.description}
            </p>
          </div>

          {/* Custom Options List */}
          {item.customOptions && item.customOptions.length > 0 && (
            <div>
              <h4 style={{ 
                fontSize: '0.9rem', 
                fontWeight: 700, 
                color: 'var(--primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '0.75rem'
              }}>
                Choose Add-Ons & Extras
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {item.customOptions.map((opt, idx) => {
                  const isSelected = selectedOptions.some(o => o.name === opt.name);
                  return (
                    <div 
                      key={idx}
                      onClick={() => toggleOption(opt)}
                      style={{
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        background: isSelected ? 'rgba(255, 107, 53, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid',
                        borderColor: isSelected ? 'var(--primary)' : 'rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '6px',
                          border: '2px solid',
                          borderColor: isSelected ? 'var(--primary)' : 'var(--text-muted)',
                          background: isSelected ? 'var(--primary)' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFF'
                        }}>
                          {isSelected && <Check size={14} />}
                        </div>
                        <span style={{ color: '#FFF', fontSize: '0.9rem', fontWeight: 600 }}>
                          {opt.name}
                        </span>
                      </div>

                      <span style={{ color: '#FFB800', fontWeight: 700, fontSize: '0.9rem' }}>
                        +₹{opt.price}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Kitchen Note */}
          <div>
            <label style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '6px', 
              color: 'var(--text-muted)',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: '0.5rem'
            }}>
              <MessageSquare size={14} /> Special Kitchen Instructions
            </label>
            <input 
              type="text"
              placeholder="e.g. Extra crisp, less spicy, sauce on the side..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--bg-glass-border)',
                borderRadius: 'var(--radius-sm)',
                padding: '0.65rem 0.9rem',
                color: '#FFF',
                fontSize: '0.88rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Bottom Bar: Quantity & Confirm button */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            marginTop: '0.5rem'
          }}>
            {/* Quantity Controls */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '4px 8px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--bg-glass-border)'
            }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFF',
                  cursor: 'pointer',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Minus size={16} />
              </button>
              <span style={{ fontWeight: 800, color: '#FFF', fontSize: '1rem', width: '24px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#FFF',
                  cursor: 'pointer',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleAdd}
              className="btn-primary"
              style={{ flexGrow: 1, justifyContent: 'center', padding: '0.8rem 1.2rem' }}
            >
              Add to Order • ₹{totalPrice}
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
