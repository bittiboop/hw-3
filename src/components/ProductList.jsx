import React from 'react';

const ProductList = () => {
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState('name');
  
  const products = [
    { id: 1, name: "Laptop", price: 1200, category: "Electronics" },
    { id: 2, name: "Headphones", price: 150, category: "Accessories" },
    { id: 3, name: "Mouse", price: 80, category: "Accessories" },
    { id: 4, name: "Keyboard", price: 120, category: "Accessories" },
    { id: 5, name: "Monitor", price: 450, category: "Electronics" },
    { id: 6, name: "Webcam", price: 90, category: "Electronics" },
  ];

 
  const sortedProducts = useMemo(() => {
    const sorted = [...products];
    if (sortBy === 'name') {
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'price-asc') {
      return sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      return sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [sortBy]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Product List</h2>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={styles.select}
        >
          <option value="name">By Name</option>
          <option value="price-asc">By Price (Ascending)</option>
          <option value="price-desc">By Price (Descending)</option>
        </select>
      </div>
      
      <div style={styles.grid}>
        {sortedProducts.map(product => (
          <div
            key={product.id}
            style={styles.card}
          >
            <div style={styles.cardHeader}>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.productCategory}>{product.category}</p>
            </div>
            <div style={styles.cardFooter}>
              <span style={styles.productPrice}>${product.price}</span>
              <button
                onClick={() => addToCart(product)}
                style={styles.addButton}
              >
                <Plus size={18} />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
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
    title:{
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#333',
    },
    select:{
        padding: '6px 12px',
        borderRadius: '4px',
        border: '1px solid #ccc',
    },
    grid:{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '16px',
    },
    card:{
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
    },
    cardHeader:{
        marginBottom: '12px',
    },
    productName:{
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#333',
        margin: 0,
    },
    productCategory:{
        fontSize: '14px',
        color: '#777',
        margin: 0,
    },
    cardFooter:{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    productPrice:{
        fontSize: '16px',
        fontWeight: 'bold',
        color: '#333',
    },
    addButton:{
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        padding: '8px 12px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
}

export default ProductList;