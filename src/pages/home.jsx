
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import products from '../data/products.js';
import { useWishlist } from "../context/wishlistContext.jsx";

const categories = [
  {
    name: "Birthday Hampers",
    image: "https://images.unsplash.com/photo-1585645187037-a27267194293?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Anniversary Hampers",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7",
  },
  {
    name: "Personalised Gifts",
    image: "https://images.unsplash.com/photo-1720798198034-6f7468e99460?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Chocolate Hampers",
    image: "https://images.unsplash.com/photo-1669825120306-413a557e2960?q=80&w=1034&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    name: "Skincare Hampers",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b",
  },
  {
    name: "Wedding Hampers",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
];





function Home({ cart, setCart }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [message, setMessage] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist, toggleWishlist } = useWishlist();

    useEffect(() => {
      setSearchTerm(searchParams.get("search") || "");
    }, [searchParams]);
  const cartTotal = cart.reduce((total, product) => {
  return total + product.price;
  }, 0);

    const filteredProducts = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });

      const addToCart = (product) => {
        setCart((previousCart) => {
          const existingProduct = previousCart.find(
            (item) => item.id === product.id
          );

          if (existingProduct) {
            return previousCart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: (item.quantity || 1) + 1 }
                : item
            );
          }

          return [...previousCart, { ...product, quantity: 1 }];
        });
        setMessage(product.name);
      };


  return (
    <>
          <Navbar
        cartCount={cart.reduce(
        (total, item) => total + (item.quantity || 1),
        0
        )}
      />

      <main>
                <section className="hero">
          <div className="hero-content">
            <p>THE ART OF THOUGHTFUL GIVING</p>

            <h1>
              Gifts that make
              <br />
              moments beautiful.
            </h1>

            <p>
              Thoughtfully curated hampers for
              <br />
              every occasion worth celebrating.
            </p>

            <button>EXPLORE COLLECTION</button>
          </div>
        </section>

        <section className="featured-products" id="featured">

          <div className="section-heading">
            <p>OUR CUSTOMER FAVOURITES</p>
            <h2>Thoughtfully Picked for You</h2>
            <span>Little boxes filled with happiness.</span>
          </div>
          <div className="product-search">
          <input
            type="text"
            placeholder="Search for a beautiful gift..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {searchTerm && (
            <button onClick={() => setSearchTerm("")}>
              Clear
            </button>
          )}
        </div>
          <div className="filter-buttons">
            {["All", "Birthday", "Chocolate", "Skincare", "Anniversary"].map(
              (category) => (
                <button
                  key={category}
                  className={selectedCategory === category ? "active" : ""}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category === "All" ? "All Products" : category}
                </button>
              )
            )}
          </div>
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

              <div className="product-image">
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>

                <span className="product-tag">{product.tag}</span>

                <button
                  className={`wishlist-button ${
                    wishlist.some((item) => item.id === product.id) ? "active" : ""
                  }`}
                  onClick={() => toggleWishlist(product)}
                >
                  {wishlist.some((item) => item.id === product.id) ? "♥" : "♡"}
                </button>
              </div>

                <div className="product-info">
                  <p>{product.category} Collection</p>

                  <h3>
                    <Link
                      to={`/product/${product.id}`}
                      className="product-name-link"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  <div className="product-price">
                    <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                    <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
                  </div>

                  <button
                    className="detail-add-button"
                    onClick={() => addToCart(product)}
                  >
                    ADD TO CART
                  </button>

                  {message === product.name && (
                    <p role="status">Added to your shopping bag.</p>
                  )}
                </div>

              </div>
            ))
          ) : (
          <p className="no-products">
              No hampers found. Try another search.
            </p>
          )}
            

          </div>

        <div className="cart-message">
          <div className="cart-summary">
            <h3>Your Shopping Bag</h3>
            <p>Items: {cart.length}</p>
            <p>Total: ₹{cartTotal.toLocaleString("en-IN")}</p>
          </div>
        </div>
        

  
        </section>



        <section className="categories" id="shop">
          <div className="section-heading">
            <p>FIND SOMETHING SPECIAL</p>
            <h2>Shop by Occasion</h2>
            <span>Thoughtful gifts for every beautiful moment.</span>
          </div>

          <div className="category-grid">
            {categories.map((category, index) => (
              <div
                className="category-card"
                key={index}
                onClick={() => {
                  const categoryName = category.name.split(" ")[0];

                  const matchingCategories = [
                    "Birthday",
                    "Anniversary",
                    "Chocolate",
                    "Skincare",
                  ];

                  if (matchingCategories.includes(categoryName)) {
                    setSelectedCategory(categoryName);
                  } else {
                    setSelectedCategory(categoryName);
                  }

                  document.getElementById("featured")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <h3>{category.name}</h3>
                  <span>EXPLORE COLLECTION →</span>
                </div>
              </div>
            ))}
          </div>
        </section>

      <section className="promo-banner">
        <div className="promo-content">
          <p>A LITTLE SOMETHING SPECIAL</p>
          <h2>Make Their Day<br />Unforgettable.</h2>
          <span>
            Beautifully curated gifts, thoughtfully packed
            and delivered with love.
          </span>
          <button>SHOP NOW</button>
        </div>
      </section>

      <section className="newsletter">
        <p>STAY IN THE LOOP</p>
        <h2>A Little Love in Your Inbox</h2>
        <span>
          Subscribe to receive updates about new collections,
          exclusive offers and gifting inspiration.
        </span>

        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you for subscribing!");
        }}>
          <input
            type="email"
            placeholder="Enter your email address"
            required
          />
          <button type="submit">SUBSCRIBE</button>
        </form>
      </section>

      </main>
      <Footer />
    </>
  );
}



export default Home;
