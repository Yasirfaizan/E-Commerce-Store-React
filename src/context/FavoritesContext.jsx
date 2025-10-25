import { createContext, useContext, useEffect, useReducer } from 'react';

const FavoritesContext = createContext();

const favoritesReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_FAVORITES':
      return action.payload || [];
    case 'ADD_FAVORITE':
      if (state.find((p) => p.id === action.payload.id)) return state;
      return [...state, action.payload];
    case 'REMOVE_FAVORITE':
      return state.filter((p) => p.id !== action.payload);
    case 'CLEAR_FAVORITES':
      return [];
    default:
      return state;
  }
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, dispatch] = useReducer(favoritesReducer, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('favorites');
      if (raw) dispatch({ type: 'LOAD_FAVORITES', payload: JSON.parse(raw) });
    } catch (err) {
      console.error('Failed to load favorites', err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (err) {
      console.error('Failed to save favorites', err);
    }
  }, [favorites]);

  const addFavorite = (product) => dispatch({ type: 'ADD_FAVORITE', payload: product });
  const removeFavorite = (productId) => dispatch({ type: 'REMOVE_FAVORITE', payload: productId });
  const clearFavorites = () => dispatch({ type: 'CLEAR_FAVORITES' });
  const isFavorite = (productId) => favorites.some((p) => p.id === productId);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, clearFavorites, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
};

export default FavoritesContext;
