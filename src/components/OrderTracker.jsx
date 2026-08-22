import React from 'react';
import { 
  Clock, 
  ChefHat, 
  CheckCircle2, 
  Bike, 
  Utensils, 
  Building2, 
  Armchair,
  ShoppingBag,
  Sparkles
} from 'lucide-react';

export default function OrderTracker({ activeOrders, setActiveTab }) {
  if (!activeOrders || activeOrders.length === 0) {
    return (
      <section style={{ maxWidth: '850px', margin: '0 auto', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: '4rem 2rem', borderRadius: 'var(--radius-lg)' }}>
          <ShoppingBag size={56} style={{ color: 'var(--text-muted)', marginBottom: '1.25rem', opacity: 0.4 }} />
          <h2 style={{ fontSize: '1.6rem', color: '#FFF', fontWeight: 800, marginBottom: '0.5rem' }}>
            No Active Orders in Kitchen Queue
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '2rem' }}>
            Your kitchen token queue is empty. Place an order from the menu or pre-book to your classroom!
          </p>
          <button onClick={() => setActiveTab('menu')} className="btn-primary">
            Explore Menu Items
          </button>
        </div>
      </section>
    );
  }

  const STAGES = [
    { key: 'received', label: 'Order Received', icon: Clock },
    { key: 'preparing', label: 'Kitchen Preparing', icon: ChefHat },
    { key: 'ready', label: 'Out for Express Delivery', icon: Bike },
    { key: 'delivered', label: 'Delivered / Picked Up', icon: CheckCircle2 }
  ];

  return (
    <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem 4rem 1.5rem' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(16, 185, 129, 0.15)',
          color: '#10B981',
          fontSize: '0.8rem',
          fontWeight: 800,
          padding: '4px 12px',
          borderRadius: 'var(--radius-full)',
          marginBottom: '0.5rem'
        }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }} />
          LIVE KITCHEN FEED
        </div>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFF' }}>
          Active Kitchen <span style={{ color: 'var(--primary)' }}>Order Tracker</span>
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {activeOrders.map(order => {
          // Find stage index
          const currentStageIndex = STAGES.findIndex(s => s.key === order.status);

          return (
            <div 
              key={order.id}
              className="glass-panel fade-in"
              style={{
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255, 107, 53, 0.3)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
              }}
            >
              
              {/* Token Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                marginBottom: '1.75rem'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    TOKEN #{order.tokenNumber}
                  </span>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#FFF', marginTop: '2px' }}>
                    Placed at {order.timePlaced}
                  </h3>
                </div>

                {/* Delivery Target Badge */}
                {order.classroomBooking ? (
                  <div style={{
                    background: 'rgba(255, 107, 53, 0.15)',
                    border: '1px solid var(--primary)',
                    color: 'var(--primary)',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Building2 size={16} />
                    Classroom: {order.classroomBooking.building.code} - {order.classroomBooking.roomNumber} ({order.classroomBooking.slot.time})
                  </div>
                ) : order.reservedTable ? (
                  <div style={{
                    background: 'rgba(255, 184, 0, 0.15)',
                    border: '1px solid #FFB800',
                    color: '#FFB800',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Armchair size={16} />
                    Table: {order.reservedTable.name} ({order.reservedTable.location})
                  </div>
                ) : (
                  <div style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: '#FFF',
                    padding: '6px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Utensils size={16} /> Express Canteen Counter Pickup
                  </div>
                )}
              </div>

              {/* Progress Steps Visualizer */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '0.5rem',
                position: 'relative',
                marginBottom: '2rem'
              }}>
                {STAGES.map((stg, idx) => {
                  const isDone = idx <= currentStageIndex;
                  const isCurrent = idx === currentStageIndex;
                  const IconComp = stg.icon;

                  return (
                    <div 
                      key={stg.key}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: '8px'
                      }}
                    >
                      <div style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        background: isCurrent 
                          ? 'var(--primary)' 
                          : isDone 
                          ? '#10B981' 
                          : 'rgba(255,255,255,0.06)',
                        color: '#FFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: isCurrent ? '0 0 20px var(--primary-glow)' : 'none',
                        transition: 'var(--transition-smooth)'
                      }}>
                        <IconComp size={22} />
                      </div>

                      <span style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: isDone ? '#FFF' : 'var(--text-muted)'
                      }}>
                        {stg.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Order Items List */}
              <div style={{
                background: 'rgba(0, 0, 0, 0.3)',
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem'
              }}>
                <h4 style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Ordered Items ({order.items.length})
                </h4>

                {order.items.map((cartItem, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '0.9rem' }}>
                        {cartItem.quantity}x
                      </span>
                      <div>
                        <span style={{ color: '#FFF', fontWeight: 600, fontSize: '0.9rem' }}>
                          {cartItem.item.name}
                        </span>
                        {cartItem.selectedOptions?.length > 0 && (
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                            + {cartItem.selectedOptions.map(o => o.name).join(', ')}
                          </p>
                        )}
                      </div>
                    </div>

                    <span style={{ color: '#FFF', fontWeight: 700, fontSize: '0.9rem' }}>
                      ₹{cartItem.totalPrice}
                    </span>
                  </div>
                ))}

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.75rem',
                  borderTop: '1px dashed rgba(255,255,255,0.1)',
                  marginTop: '4px'
                }}>
                  <span style={{ fontWeight: 700, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Total Paid via Wallet
                  </span>
                  <span style={{ fontWeight: 800, color: '#FFB800', fontSize: '1.15rem' }}>
                    ₹{order.totalAmount}
                  </span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
