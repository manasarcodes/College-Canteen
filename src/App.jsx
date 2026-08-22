import React, { useState, useEffect } from 'react';
import { MENU_ITEMS } from './data/menu';
import Navbar from './components/Navbar';
import MenuSection from './components/MenuSection';
import CustomizerModal from './components/CustomizerModal';
import PreorderAndSeating from './components/PreorderAndSeating';
import FoodRoulette from './components/FoodRoulette';
import OrderTracker from './components/OrderTracker';
import CartDrawer from './components/CartDrawer';
import QRPayModal from './components/QRPayModal';
import { Sparkles, UtensilsCrossed, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('menu'); // 'menu', 'preorder', 'roulette', 'tracker'
  const [searchQuery, setSearchQuery] = useState('');
  
  // Cart State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Customizer Modal State
  const [customizerItem, setCustomizerItem] = useState(null);

  // QR Code Scanner Payment Modal State
  const [isQRPayModalOpen, setIsQRPayModalOpen] = useState(false);
  const [qrPayAmount, setQrPayAmount] = useState(0);

  // Classroom Pre-Booking & Seating State
  const [classroomBooking, setClassroomBooking] = useState(null);
  const [reservedTable, setReservedTable] = useState(null);

  // Kitchen Orders State
  const [activeOrders, setActiveOrders] = useState([]);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Add Item to Cart (Direct or from Customizer)
  const handleAddToCartDirect = (item) => {
    const cartItem = {
      item,
      selectedOptions: [],
      specialInstructions: '',
      quantity: 1,
      unitPrice: item.price,
      totalPrice: item.price
    };
    setCart([...cart, cartItem]);
    showToast(`Added "${item.name}" to cart! 🍔`);
  };

  const handleAddToCartCustomized = (customizedData) => {
    setCart([...cart, customizedData]);
    showToast(`Added "${customizedData.item.name}" with custom add-ons! 😋`);
  };

  // Cart operations
  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(index);
      return;
    }
    const updated = [...cart];
    updated[index].quantity = newQty;
    updated[index].totalPrice = updated[index].unitPrice * newQty;
    setCart(updated);
  };

  const handleRemoveFromCart = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };

  // Open QR Scanner Payment
  const handleOpenQRModal = (amount = 0) => {
    const total = amount > 0 ? amount : cart.reduce((acc, c) => acc + c.totalPrice, 0);
    setQrPayAmount(total);
    setIsQRPayModalOpen(true);
  };

  // Place Order Handler
  const handlePlaceOrder = (orderData) => {
    setActiveOrders(prev => [orderData, ...prev]);
    setCart([]);
    showToast(`Order #${orderData.tokenNumber} sent to kitchen queue! 👨‍🍳`);
  };

  // Confirm Payment from QR Scanner modal
  const handleConfirmQRPayment = () => {
    const subtotal = cart.reduce((acc, c) => acc + c.totalPrice, 0);
    const taxAmount = Math.round(subtotal * 0.05);
    const totalAmount = qrPayAmount > 0 ? qrPayAmount : subtotal + taxAmount;

    const orderData = {
      id: `ord-${Date.now()}`,
      tokenNumber: `CB-${Math.floor(1000 + Math.random() * 9000)}`,
      items: cart.length > 0 ? [...cart] : [{ item: MENU_ITEMS[0], quantity: 1, totalPrice: totalAmount }],
      subtotal,
      taxAmount,
      totalAmount,
      classroomBooking,
      reservedTable,
      paymentMethod: 'UPI QR Scanner',
      status: 'received',
      timePlaced: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    handlePlaceOrder(orderData);
    setIsCartOpen(false);
    setActiveTab('tracker');
  };

  // Calculate cart total summary
  const cartTotal = cart.reduce((acc, c) => acc + c.totalPrice, 0);
  const cartItemsCount = cart.reduce((acc, c) => acc + c.quantity, 0);

  // Automatically advance order stage after 12 seconds to simulate live kitchen workflow
  useEffect(() => {
    if (activeOrders.length === 0) return;

    const timer = setInterval(() => {
      setActiveOrders(prevOrders => {
        return prevOrders.map(ord => {
          if (ord.status === 'received') return { ...ord, status: 'preparing' };
          if (ord.status === 'preparing') return { ...ord, status: 'ready' };
          if (ord.status === 'ready') return { ...ord, status: 'delivered' };
          return ord;
        });
      });
    }, 12000);

    return () => clearInterval(timer);
  }, [activeOrders]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      
      {/* Toast Floating Notification */}
      {toastMessage && (
        <div className="toast-pop" style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 200,
          background: 'linear-gradient(135deg, #1B102D, #0D0714)',
          border: '1px solid var(--primary)',
          color: '#FFF',
          padding: '0.75rem 1.6rem',
          borderRadius: 'var(--radius-full)',
          boxShadow: '0 12px 35px rgba(168, 85, 247, 0.5)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontWeight: 700,
          fontSize: '0.9rem'
        }}>
          <Sparkles size={16} style={{ color: 'var(--primary)' }} />
          {toastMessage}
        </div>
      )}

      {/* Main Navbar */}
      <Navbar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItemsCount={cartItemsCount}
        cartTotal={cartTotal}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
        onOpenQRMoney={() => handleOpenQRModal()}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeOrderCount={activeOrders.filter(o => o.status !== 'delivered').length}
      />

      {/* Tab Content Routing */}
      <main style={{ flexGrow: 1 }}>
        {activeTab === 'menu' && (
          <MenuSection 
            menuItems={MENU_ITEMS}
            onAddToCart={handleAddToCartDirect}
            onOpenCustomizer={(item) => setCustomizerItem(item)}
            searchQuery={searchQuery}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'preorder' && (
          <PreorderAndSeating 
            classroomBooking={classroomBooking}
            setClassroomBooking={setClassroomBooking}
            reservedTable={reservedTable}
            setReservedTable={setReservedTable}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'roulette' && (
          <FoodRoulette 
            menuItems={MENU_ITEMS}
            onAddToCart={handleAddToCartDirect}
            onOpenCustomizer={(item) => setCustomizerItem(item)}
          />
        )}

        {activeTab === 'tracker' && (
          <OrderTracker 
            activeOrders={activeOrders}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Customizer Modal */}
      {customizerItem && (
        <CustomizerModal 
          item={customizerItem}
          onClose={() => setCustomizerItem(null)}
          onConfirm={handleAddToCartCustomized}
        />
      )}

      {/* UPI QR Payment Modal */}
      <QRPayModal 
        isOpen={isQRPayModalOpen}
        onClose={() => setIsQRPayModalOpen(false)}
        totalAmount={qrPayAmount > 0 ? qrPayAmount : cartTotal}
        onConfirmPayment={handleConfirmQRPayment}
      />

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCart([])}
        classroomBooking={classroomBooking}
        reservedTable={reservedTable}
        onOpenQRMoney={handleOpenQRModal}
        onPlaceOrder={handlePlaceOrder}
        setActiveTab={setActiveTab}
      />

      {/* Footer */}
      <footer style={{
        marginTop: 'auto',
        background: 'rgba(15, 23, 42, 0.95)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '2rem 1.5rem',
        color: 'var(--text-muted)',
        fontSize: '0.85rem'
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UtensilsCrossed size={18} style={{ color: 'var(--primary)' }} />
            <span style={{ color: '#FFF', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
              SNPSU College Canteen
            </span>
            <span>• Smart Kitchen & Express Classroom Delivery System</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Crafted with <Heart size={14} fill="#FF6B35" color="#FF6B35" /> for SNPSU Campus Foodies
          </div>
        </div>
      </footer>

    </div>
  );
}
