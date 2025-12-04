import React from 'react';
import { ShoppingCart, Trash2, X } from 'react-feather';
import { useCart } from '../context/CartContext';
import { useMemo } from 'react';

const Cart = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();

 
  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  
  const totalItems = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <ShoppingCart size={28} style={styles.icon} />
          <h2 style={styles.title}>
            Cart
            {totalItems > 0 && (
              <span style={styles.badge}>
                {totalItems}
              </span>
            )}
          </h2>
        </div>
        {cartItems.length > 0 && (
          <button
            onClick={clearCart}
            style={styles.clearButton}
          >
            <Trash2 size={18} />
            Clear Cart
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div style={styles.emptyCart}>
          <ShoppingCart size={64} style={styles.emptyCartIcon} />
          <p style={styles.emptyCartText}>Cart is empty</p>
          <p style={styles.emptyCartSubtext}>Add products from the list</p>
        </div>
      ) : (
        <>
          <div style={styles.cartItems}>
            {cartItems.map(item => (
              <div
                key={item.id}
                style={styles.cartItem}
              >
                <div style={styles.cartItemContent}>
                  <h3 style={styles.cartItemName}>{item.name}</h3>
                  <p style={styles.cartItemDetails}>
                    ${item.price} × {item.quantity} = ${item.price * item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={styles.removeButton}
                  title="Remove from cart"
                >
                  <X size={20} />
                </button>
              </div>
            ))}
          </div>

          <div style={styles.totalContainer}>
            <div style={styles.totalContent}>
              <span style={styles.totalLabel}>Total:</span>
              <span style={styles.totalAmount}>${total}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const styles={
    container:{
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        padding: '16px',
    },
    header:{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
    },
    headerContent:{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    icon:{
        color: '#75a5dcff',
    },
    title:{
        fontSize: '20px',
        fontWeight: 'bold',
        color: '#333',
    },
    badge:{
        backgroundColor: '#ff6b6b',
        color: '#fff',
        marginLeft: '8px',
        borderRadius: '12px',
        padding: '2px 8px',
    },
    clearButton:{
        backgroundColor: '#ff6b6b',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        padding: '6px 12px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
    },
    emptyCart:{
        textAlign: 'center',
        padding: '24px',
    },
    emptyCartIcon:{
        color: '#ccc',
        marginBottom: '16px',
    },
    emptyCartText:{
        fontSize: '18px',
        color: '#777',
        margin: 0,
    },
    emptyCartSubtext:{
        fontSize: '14px',
        color: '#aaa',
        marginTop: '8px',
    },
    cartItems:{
        maxHeight: '300px',
        overflowY: 'auto',
        marginBottom: '16px',
    },
    cartItem:{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 0',
        borderBottom: '1px solid #eee',
        backgroundColor: '#ccc',
    },
    cartItemContent:{
        flex: 1,
    },
    cartItemName:{
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#333',
        margin: 0,
    },
    cartItemDetails:{
        fontSize: '14px',
        color: '#555',
    },
    removeButton:{
        backgroundColor: '#ff4d4d',
        color: '#fff',
        border: 'none',
    },
    totalContainer:{
        borderTop: '2px solid #eee',
        paddingTop: '12px',
    },
    totalContent:{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '18px',
        fontWeight: 'bold',
    },
    totalLabel:{
        color: '#333',
    },
    totalAmount:{
        color: '#78c189ff',
    },
}
export default Cart;