import React, { useState } from 'react';
import { CAMPUS_BUILDINGS, DELIVERY_SLOTS, CANTEEN_TABLES } from '../data/menu';
import { 
  Building2, 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle2, 
  Sparkles, 
  UtensilsCrossed, 
  DoorOpen, 
  Zap,
  Armchair
} from 'lucide-react';

export default function PreorderAndSeating({ 
  classroomBooking, 
  setClassroomBooking,
  reservedTable,
  setReservedTable,
  setActiveTab
}) {
  const [activeSubTab, setActiveSubTab] = useState('classroom'); // 'classroom' or 'seating'
  
  // Classroom Form State
  const [selectedBuilding, setSelectedBuilding] = useState(CAMPUS_BUILDINGS[0]);
  const [selectedFloor, setSelectedFloor] = useState(CAMPUS_BUILDINGS[0].floors[1]);
  const [roomNumber, setRoomNumber] = useState('CS-204');
  const [selectedSlot, setSelectedSlot] = useState(DELIVERY_SLOTS[0]);
  const [deliveryType, setDeliveryType] = useState('desk'); // 'desk' or 'express_counter'
  const [isSavedAlert, setIsSavedAlert] = useState(false);

  const handleSaveClassroomBooking = () => {
    setClassroomBooking({
      building: selectedBuilding,
      floor: selectedFloor,
      roomNumber,
      slot: selectedSlot,
      deliveryType
    });
    setIsSavedAlert(true);
    setTimeout(() => setIsSavedAlert(false), 4000);
  };

  const handleToggleTable = (table) => {
    if (table.isOccupied) return;
    if (reservedTable?.id === table.id) {
      setReservedTable(null);
    } else {
      setReservedTable(table);
    }
  };

  return (
    <section style={{ maxWidth: '1250px', margin: '0 auto', padding: '2rem 1.5rem 4rem 1.5rem' }}>
      
      {/* Sub-Tab Selector */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        marginBottom: '2.5rem'
      }}>
        <div style={{
          display: 'flex',
          background: 'rgba(21, 24, 33, 0.9)',
          padding: '6px',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--bg-glass-border)'
        }}>
          <button
            onClick={() => setActiveSubTab('classroom')}
            style={{
              padding: '0.7rem 1.6rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeSubTab === 'classroom' ? 'linear-gradient(135deg, var(--primary), #E0531F)' : 'transparent',
              color: activeSubTab === 'classroom' ? '#FFF' : 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.95rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'var(--transition-fast)'
            }}
          >
            <Building2 size={18} />
            Classroom Express Pre-Order
          </button>

          <button
            onClick={() => setActiveSubTab('seating')}
            style={{
              padding: '0.7rem 1.6rem',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeSubTab === 'seating' ? 'linear-gradient(135deg, var(--primary), #E0531F)' : 'transparent',
              color: activeSubTab === 'seating' ? '#FFF' : 'var(--text-muted)',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.95rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'var(--transition-fast)'
            }}
          >
            <Armchair size={18} />
            Canteen Table Reservation
          </button>
        </div>
      </div>

      {/* CLASSROOM EXPRESS PRE-BOOKING SECTION */}
      {activeSubTab === 'classroom' && (
        <div className="fade-in">
          
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFF', marginBottom: '0.5rem' }}>
              Pre-Book Food Directly to Your <span style={{ color: 'var(--primary)' }}>Classroom</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
              Skip canteen queues entirely! Tell us your lecture block and break time. Our express runner will deliver your hot order right outside your classroom door.
            </p>
          </div>

          {isSavedAlert && (
            <div style={{
              maxWidth: '700px',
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
              Classroom delivery location saved! All items added to cart will be scheduled for this room.
            </div>
          )}

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>

            {/* Left: Building Selection & Room Details */}
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#FFF', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building2 size={20} style={{ color: 'var(--primary)' }} /> Select Campus Building
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                {CAMPUS_BUILDINGS.map(bldg => {
                  const isSelected = selectedBuilding.id === bldg.id;
                  return (
                    <div
                      key={bldg.id}
                      onClick={() => {
                        setSelectedBuilding(bldg);
                        setSelectedFloor(bldg.floors[0]);
                      }}
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        background: isSelected ? 'rgba(255, 107, 53, 0.15)' : 'rgba(255,255,255,0.03)',
                        border: '1px solid',
                        borderColor: isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      <span style={{
                        background: isSelected ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                        color: '#FFF',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        padding: '2px 8px',
                        borderRadius: '4px'
                      }}>
                        {bldg.code}
                      </span>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#FFF', marginTop: '8px' }}>
                        {bldg.name}
                      </h4>
                    </div>
                  );
                })}
              </div>

              {/* Floor & Room Inputs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '6px' }}>
                    Select Floor / Wing
                  </label>
                  <select
                    value={selectedFloor}
                    onChange={(e) => setSelectedFloor(e.target.value)}
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--bg-glass-border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.75rem 1rem',
                      color: '#FFF',
                      fontSize: '0.9rem',
                      outline: 'none'
                    }}
                  >
                    {selectedBuilding.floors.map((fl, i) => (
                      <option key={i} value={fl} style={{ background: '#151821', color: '#FFF' }}>
                        {fl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '6px' }}>
                    Exact Classroom / Lab Number
                  </label>
                  <div style={{ position: 'relative' }}>
                    <DoorOpen size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                    <input 
                      type="text"
                      value={roomNumber}
                      onChange={(e) => setRoomNumber(e.target.value)}
                      placeholder="e.g. Room 204 B"
                      style={{
                        width: '100%',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--bg-glass-border)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.75rem 1rem 0.75rem 2.5rem',
                        color: '#FFF',
                        fontSize: '0.9rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>
              </div>

            </div>

            {/* Right: Slot Selection & Mode */}
            <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#FFF', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Clock size={20} style={{ color: '#FFB800' }} /> Target Break Time Slot
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  {DELIVERY_SLOTS.map(slot => {
                    const isSelected = selectedSlot.id === slot.id;
                    return (
                      <div
                        key={slot.id}
                        onClick={() => setSelectedSlot(slot)}
                        style={{
                          padding: '0.9rem 1.1rem',
                          borderRadius: 'var(--radius-md)',
                          background: isSelected ? 'rgba(255, 184, 0, 0.15)' : 'rgba(255,255,255,0.03)',
                          border: '1px solid',
                          borderColor: isSelected ? '#FFB800' : 'rgba(255,255,255,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          cursor: 'pointer',
                          transition: 'var(--transition-fast)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <Clock size={16} style={{ color: isSelected ? '#FFB800' : 'var(--text-muted)' }} />
                          <div>
                            <span style={{ color: '#FFF', fontWeight: 700, fontSize: '0.95rem' }}>
                              {slot.label}
                            </span>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{slot.type}</p>
                          </div>
                        </div>

                        {isSelected && <CheckCircle2 size={20} style={{ color: '#FFB800' }} />}
                      </div>
                    );
                  })}
                </div>

                {/* Delivery Mode: Desk or Express Counter */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '8px' }}>
                    Delivery Mode
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <button
                      onClick={() => setDeliveryType('desk')}
                      style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid',
                        borderColor: deliveryType === 'desk' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                        background: deliveryType === 'desk' ? 'rgba(255, 107, 53, 0.15)' : 'transparent',
                        color: deliveryType === 'desk' ? 'var(--primary)' : 'var(--text-muted)',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      🚀 Classroom Desk Delivery
                    </button>
                    <button
                      onClick={() => setDeliveryType('express_counter')}
                      style={{
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid',
                        borderColor: deliveryType === 'express_counter' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                        background: deliveryType === 'express_counter' ? 'rgba(255, 107, 53, 0.15)' : 'transparent',
                        color: deliveryType === 'express_counter' ? 'var(--primary)' : 'var(--text-muted)',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        cursor: 'pointer'
                      }}
                    >
                      ⚡ Express Counter Pickup
                    </button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button
                  onClick={handleSaveClassroomBooking}
                  className="btn-primary"
                  style={{ flexGrow: 1, justifyContent: 'center' }}
                >
                  Save Classroom Delivery Location
                </button>
                <button
                  onClick={() => {
                    handleSaveClassroomBooking();
                    setActiveTab('menu');
                  }}
                  className="btn-secondary"
                >
                  Browse Menu
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* CANTEEN TABLE SEATING SECTION */}
      {activeSubTab === 'seating' && (
        <div className="fade-in">
          
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFF', marginBottom: '0.5rem' }}>
              Canteen Live Seating & <span style={{ color: '#FFB800' }}>Table Map</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Planning to sit with your study group? Lock in your favorite table before heading downstairs!
            </p>
          </div>

          {/* Active Reservation Banner */}
          {reservedTable && (
            <div style={{
              background: 'linear-gradient(90deg, rgba(255, 184, 0, 0.2), rgba(255, 107, 53, 0.2))',
              border: '1px solid #FFB800',
              padding: '1rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Armchair size={24} style={{ color: '#FFB800' }} />
                <div>
                  <h4 style={{ color: '#FFF', fontWeight: 800, fontSize: '1.05rem' }}>
                    Reserved: {reservedTable.name} ({reservedTable.type} • {reservedTable.capacity} Seats)
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    Location: {reservedTable.location} • Held for 20 minutes after order placement
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => setReservedTable(null)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#FFF',
                  border: 'none',
                  padding: '0.4rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.8rem'
                }}
              >
                Cancel Reservation
              </button>
            </div>
          )}

          {/* Seating Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}>
            {CANTEEN_TABLES.map(table => {
              const isOccupied = table.isOccupied;
              const isReservedByMe = reservedTable?.id === table.id;

              return (
                <div
                  key={table.id}
                  onClick={() => handleToggleTable(table)}
                  className="glass-panel"
                  style={{
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid',
                    borderColor: isReservedByMe ? '#FFB800' : isOccupied ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.4)',
                    background: isReservedByMe 
                      ? 'rgba(255, 184, 0, 0.12)' 
                      : isOccupied 
                      ? 'rgba(239, 68, 68, 0.08)' 
                      : 'rgba(16, 185, 129, 0.08)',
                    cursor: isOccupied ? 'not-allowed' : 'pointer',
                    transition: 'var(--transition-fast)',
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#FFF', fontFamily: 'var(--font-heading)' }}>
                      {table.name}
                    </span>
                    
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: 'var(--radius-full)',
                      background: isReservedByMe 
                        ? '#FFB800' 
                        : isOccupied 
                        ? 'rgba(239, 68, 68, 0.2)' 
                        : 'rgba(16, 185, 129, 0.2)',
                      color: isReservedByMe ? '#111827' : isOccupied ? '#EF4444' : '#10B981'
                    }}>
                      {isReservedByMe ? 'YOUR RESERVATION' : isOccupied ? 'OCCUPIED' : 'VACANT'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Users size={14} /> {table.capacity} Person Seating
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} /> {table.location}
                    </div>
                  </div>

                  {!isOccupied && (
                    <button
                      style={{
                        width: '100%',
                        marginTop: '1.25rem',
                        padding: '0.55rem',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        background: isReservedByMe ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                        color: '#FFF',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        cursor: 'pointer'
                      }}
                    >
                      {isReservedByMe ? 'Selected Table' : 'Reserve Table'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      )}

    </section>
  );
}
