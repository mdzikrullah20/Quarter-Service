import { createContext, useContext, useState } from 'react';

const CART_STORAGE_KEY = 'quarter-service-property-inquiries';
const PropertyCartContext = createContext(null);

function readCart() {
  const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
  if (!savedCart) return [];

  const parsedCart = JSON.parse(savedCart);
  if (!Array.isArray(parsedCart) || parsedCart.some((id) => !Number.isInteger(id))) {
    throw new Error('Saved property inquiry list is invalid.');
  }
  return parsedCart;
}

export function PropertyCartProvider({ children }) {
  const [propertyIds, setPropertyIds] = useState(readCart);

  const saveCart = (nextIds) => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextIds));
    setPropertyIds(nextIds);
  };

  const addProperty = (id) => {
    if (!propertyIds.includes(id)) saveCart([...propertyIds, id]);
  };

  const removeProperty = (id) => {
    saveCart(propertyIds.filter((propertyId) => propertyId !== id));
  };

  const hasProperty = (id) => propertyIds.includes(id);

  return (
    <PropertyCartContext.Provider value={{ propertyIds, addProperty, removeProperty, hasProperty }}>
      {children}
    </PropertyCartContext.Provider>
  );
}

// The provider and its companion hook intentionally share this context module.
// eslint-disable-next-line react-refresh/only-export-components
export function usePropertyCart() {
  const context = useContext(PropertyCartContext);
  if (!context) throw new Error('usePropertyCart must be used within PropertyCartProvider.');
  return context;
}
