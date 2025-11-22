// src/components/Cart.jsx
import React, { useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  incrementQty,
  decrementQty,
  removeItem,
  clearCart,
} from "../redux/actions/cartActions";
import { useTheme } from "../context/ThemeContext";

const CATALOG = [
  { id: "p1", name: "Notebook", price: 4.5 },
  { id: "p2", name: "Markers", price: 6.0 },
  { id: "p3", name: "Backpack", price: 29.99 },
  { id: "p4", name: "Water Bottle", price: 12.99 },
];

export default function Cart() {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const items = useSelector((state) => state.addCart.items);

  const summary = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [items]);

  const wrapperStyle = {
    maxWidth: "1180px",
    margin: "2.25rem auto",
    padding: "0 1.5rem 2rem",
  };

  const panel = {
    background: colors.card,
    borderRadius: "22px",
    border: `1px solid ${colors.border}`,
    boxShadow: colors.softShadow,
    padding: "1.5rem 1.6rem",
  };

  const primaryButton = {
    border: "none",
    borderRadius: "999px",
    padding: "0.5rem 1.25rem",
    backgroundImage: colors.gradient,
    color: "#ffffff",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: colors.glowShadow,
    letterSpacing: "0.03em",
  };

  const iconButton = {
    borderRadius: "999px",
    border: "none",
    width: 28,
    height: 28,
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    background: colors.gradientSoft,
    color: colors.textPrimary,
  };

  const dangerButton = {
    ...primaryButton,
    backgroundImage: "linear-gradient(135deg, #ff5c7a, #ff2f5c)",
    boxShadow: "0 0 18px rgba(255, 95, 129, 0.6)",
    padding: "0.4rem 1rem",
    fontSize: "0.8rem",
  };

  return (
    <main style={wrapperStyle}>
      <section
        style={{
          marginBottom: "1.8rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1rem",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "1.9rem",
              margin: 0,
              color: colors.textPrimary,
            }}
          >
            Shopping Cart
          </h1>
          <p
            style={{
              marginTop: "0.4rem",
              color: colors.textSecondary,
              fontSize: "0.9rem",
            }}
          >
            Add classroom essentials to your cart and review totals with tax
            included.
          </p>
        </div>

        {items.length > 0 && (
          <button onClick={() => dispatch(clearCart())} style={dangerButton}>
            Clear Cart
          </button>
        )}
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1.1fr)",
          gap: "1.75rem",
        }}
      >
        {/* Catalog */}
        <div style={panel}>
          <h2
            style={{
              marginTop: 0,
              marginBottom: "0.75rem",
              fontSize: "1.1rem",
            }}
          >
            Catalog
          </h2>
          <p
            style={{
              marginTop: 0,
              marginBottom: "1rem",
              fontSize: "0.85rem",
              color: colors.textSecondary,
            }}
          >
            Click <strong>Add to Cart</strong> to attach an item to the Redux
            store.
          </p>

          {CATALOG.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.75rem 0.4rem",
                borderRadius: "14px",
                marginBottom: "0.4rem",
              }}
            >
              <div>
                <div style={{ fontWeight: 500 }}>{item.name}</div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: colors.textSecondary,
                  }}
                >
                  ${item.price.toFixed(2)}
                </div>
              </div>

              <button
                style={primaryButton}
                onClick={() => dispatch(addItem(item))}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart */}
        <div style={panel}>
          <h2
            style={{
              marginTop: 0,
              marginBottom: "0.9rem",
              fontSize: "1.1rem",
            }}
          >
            Your Cart
          </h2>

          {items.length === 0 && (
            <p
              style={{
                marginTop: "0.4rem",
                color: colors.textSecondary,
                fontSize: "0.9rem",
              }}
            >
              Your cart is currently empty. Add items from the catalog to get
              started.
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              style={{
                padding: "0.85rem 0.5rem",
                borderBottom: `1px dashed ${colors.border}`,
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500 }}>{item.name}</div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: colors.muted,
                    marginTop: 2,
                  }}
                >
                  ${item.price.toFixed(2)} each
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    marginTop: 4,
                    color: colors.textSecondary,
                  }}
                >
                  Line total:{" "}
                  <strong>
                    ${(item.price * item.qty).toFixed(2)}
                  </strong>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <button
                  style={iconButton}
                  onClick={() => dispatch(decrementQty(item.id))}
                >
                  −
                </button>
                <span style={{ minWidth: 22, textAlign: "center" }}>
                  {item.qty}
                </span>
                <button
                  style={iconButton}
                  onClick={() => dispatch(incrementQty(item.id))}
                >
                  +
                </button>
              </div>

              <button
                style={dangerButton}
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </div>
          ))}

          {items.length > 0 && (
            <div
              style={{
                marginTop: "1rem",
                paddingTop: "0.75rem",
                borderTop: `1px solid ${colors.border}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.9rem",
                  marginBottom: "0.2rem",
                }}
              >
                <span>Subtotal</span>
                <span>${summary.subtotal.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.9rem",
                  marginBottom: "0.4rem",
                  color: colors.textSecondary,
                }}
              >
                <span>Tax (8%)</span>
                <span>${summary.tax.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "0.4rem",
                }}
              >
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: "1rem",
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "1.15rem",
                  }}
                >
                  ${summary.total.toFixed(2)}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
