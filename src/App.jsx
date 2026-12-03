
import { useMemo, useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "HP Pavilion Laptop", category: "Laptops", price: 850000, oldPrice: 950000, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900", description: "A stylish laptop for work, study and entertainment." },
  { id: 2, name: "Apple MacBook", category: "Laptops", price: 1200000, oldPrice: 1350000, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900", description: "Premium performance with a beautiful modern design." },
  { id: 3, name: "Gaming Laptop", category: "Laptops", price: 1450000, oldPrice: 1600000, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900", description: "Powerful gaming performance and immersive entertainment." },
  { id: 4, name: "Samsung Smartphone", category: "Phones", price: 520000, oldPrice: 600000, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900", description: "Stay connected with a sleek modern smartphone." },
  { id: 5, name: "Apple iPhone", category: "Phones", price: 950000, oldPrice: 1100000, image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=900", description: "A premium smartphone for everyday life." },
  { id: 6, name: "Wireless Headphones", category: "Audio", price: 85000, oldPrice: 110000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900", description: "Enjoy your favourite music with wireless freedom." },
  { id: 7, name: "Smart Watch", category: "Accessories", price: 95000, oldPrice: 125000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900", description: "A smart everyday companion for your wrist." },
  { id: 8, name: "Digital Camera", category: "Cameras", price: 380000, oldPrice: 450000, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900", description: "Capture life's special moments in beautiful detail." },
  { id: 9, name: "Gaming Controller", category: "Gaming", price: 75000, oldPrice: 95000, image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=900", description: "Take your gaming experience to another level." },
  { id: 10, name: "Bluetooth Speaker", category: "Audio", price: 65000, oldPrice: 85000, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900", description: "Enjoy rich sound wherever you go." },
  { id: 11, name: "Modern Tablet", category: "Accessories", price: 350000, oldPrice: 400000, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=900", description: "A convenient screen for reading, work and play." },
  { id: 12, name: "Wireless Computer Mouse", category: "Accessories", price: 25000, oldPrice: 35000, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=900", description: "Comfortable control for your everyday computer tasks." },
];

const categories = [
  "All Products",
  "Laptops",
  "Phones",
  "Audio",
  "Accessories",
  "Cameras",
  "Gaming",
];

const money = (amount) =>
  "₦" + amount.toLocaleString("en-NG");

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Products");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All Products" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product, amount = 1) {
    setCart((previous) => {
      const existing = previous.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + amount }
            : item
        );
      }

      return [...previous, { ...product, quantity: amount }];
    });

    setSelectedProduct(null);
    setQuantity(1);
  }

  function updateCart(id, change) {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div className="techmart">
      <div className="top-strip">
        🎄 CHRISTMAS MEGA SALE 2026
        <span> | Amazing gifts. Amazing prices. Amazing moments!</span>
      </div>

      <header className="main-header">
        <a href="#home" className="brand">
          <span className="brand-icon">✦</span>
          TECH<span className="brand-highlight">MART</span>
        </a>

        <div className="header-search">
          <input
            type="search"
            placeholder="Search laptops, phones, gadgets..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button onClick={() => {
            document.getElementById("products")?.scrollIntoView({
              behavior: "smooth",
            });
          }}>
            SEARCH
          </button>
        </div>

        <button className="cart-button" onClick={() => setCartOpen(true)}>
          🛒 My Cart <span>{cartCount}</span>
        </button>
      </header>

      <nav className="navigation">
        <a href="#home">HOME</a>
        <a href="#products">SHOP</a>
        <a href="#deals">CHRISTMAS DEALS</a>
        <a href="#about">ABOUT US</a>
        <a href="#contact">CONTACT</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="hero-tag">THE MAGIC OF CHRISTMAS IS HERE</span>
            <h1>
              Make This Christmas
              <span> Unforgettable!</span>
            </h1>
            <p>
              Discover amazing technology, wonderful gifts
              and exciting festive deals at TechMart.
            </p>
            <a href="#products" className="primary-button">
              EXPLORE PRODUCTS <span>→</span>
            </a>
            <div className="hero-note">
              ✨ Special festive shopping experience
            </div>
          </div>

          <div className="hero-decoration" aria-hidden="true">
            <span>🎄</span>
            <span>🎁</span>
            <span>⭐</span>
          </div>
        </section>

        <section className="benefits">
          <div><span>🚚</span><div><strong>Easy Shopping</strong><small>Simple product browsing</small></div></div>
          <div><span>🎁</span><div><strong>Festive Deals</strong><small>Special Christmas offers</small></div></div>
          <div><span>💳</span><div><strong>Easy Checkout</strong><small>Shopping cart and totals</small></div></div>
          <div><span>💚</span><div><strong>TechMart Quality</strong><small>Gadgets for everyone</small></div></div>
        </section>

        <section className="deal-banner" id="deals">
          <div>
            <span>🎅 SEASON OF GIVING</span>
            <h2>Christmas Mega Deals</h2>
            <p>Find a special gift for someone you love.</p>
          </div>
          <a href="#products">SHOP THE DEALS →</a>
        </section>

        <section className="shop-section" id="products">
          <div className="section-title">
            <div>
              <span className="eyebrow">YOUR FAVOURITE GADGETS</span>
              <h2>Explore Our Products</h2>
            </div>
            <span className="product-count">
              {filteredProducts.length} products
            </span>
          </div>

          <div className="category-bar">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "selected-category" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => {
              const discount = Math.round(
                ((product.oldPrice - product.price) /
                  product.oldPrice) * 100
              );

              return (
                <article className="product-card" key={product.id}>
                  <div className="product-image-wrap">
                    <span className="discount-badge">
                      -{discount}%
                    </span>
                    <button
                      className="view-product"
                      aria-label={`View ${product.name}`}
                      onClick={() => {
                        setSelectedProduct(product);
                        setQuantity(1);
                      }}
                    >
                      VIEW
                    </button>
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onClick={() => {
                        setSelectedProduct(product);
                        setQuantity(1);
                      }}
                    />
                  </div>

                  <div className="product-info">
                    <small>{product.category}</small>
                    <h3>{product.name}</h3>
                    <strong>{money(product.price)}</strong>
                    <del>{money(product.oldPrice)}</del>
                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      ADD TO CART
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-state">
              <span>🔎</span>
              <h3>No products found</h3>
              <p>Try another product name or category.</p>
            </div>
          )}
        </section>

        <section className="about-section" id="about">
          <span className="eyebrow">WELCOME TO TECHMART</span>
          <h2>Technology Meets Happiness</h2>
          <p>
            TechMart brings together the gadgets and technology
            that make everyday life more exciting. Discover,
            explore and enjoy a wonderful shopping experience.
          </p>
        </section>

        <section className="birthday-message">
          <span>❤️ A LITTLE MESSAGE</span>
          <h2>Made with Love, Shared with Joy.</h2>
          <p>A special project created to celebrate someone special.</p>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-brand">
          <h2>TECH<span>MART</span> 🎄</h2>
          <p>Making Christmas shopping magical.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#deals">Christmas Deals</a>
        </div>
        <div>
          <h3>Information</h3>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
        </div>
        <div className="footer-bottom">
          © 2026 TechMart. Made with ❤️ for a special birthday.
        </div>
      </footer>

      {selectedProduct && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              ✕
            </button>

            <div className="modal-image">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
            </div>

            <div className="modal-content">
              <span className="eyebrow">{selectedProduct.category}</span>
              <h2>{selectedProduct.name}</h2>
              <h3>{money(selectedProduct.price)}</h3>
              <del>{money(selectedProduct.oldPrice)}</del>
              <p>{selectedProduct.description}</p>

              <div className="quantity-row">
                <span>Quantity</span>
                <div className="quantity-control">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                  <strong>{quantity}</strong>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>

              <div className="modal-total">
                Total: {money(selectedProduct.price * quantity)}
              </div>

              <button
                className="add-button modal-add"
                onClick={() => addToCart(selectedProduct, quantity)}
              >
                ADD TO CART 🛒
              </button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="modal-backdrop" onClick={() => setCartOpen(false)}>
          <div className="cart-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setCartOpen(false)}>
              ✕
            </button>

            <h2>My Shopping Cart 🛒</h2>

            {cart.length === 0 ? (
              <div className="empty-state">
                <span>🛍️</span>
                <h3>Your cart is empty</h3>
                <p>Explore our products and add something you love.</p>
              </div>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <strong>{money(item.price)}</strong>
                      <div className="quantity-control">
                        <button onClick={() => updateCart(item.id, -1)}>−</button>
                        <strong>{item.quantity}</strong>
                        <button onClick={() => updateCart(item.id, 1)}>+</button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="cart-total">
                  <span>Cart total</span>
                  <strong>{money(cartTotal)}</strong>
                </div>

                <button
                  className="add-button checkout-button"
                  onClick={() => alert("This is a demo checkout. No payment has been taken.")}
                >
                  PROCEED TO CHECKOUT
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
