import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  category: 'all',
  priceRange: 'all',
  searchQuery: '',
  sortBy: 'default',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.category = 'all';
      state.priceRange = 'all';
      state.searchQuery = '';
      state.sortBy = 'default';
    },
  },
});

export const { setCategory, setPriceRange, setSearchQuery, setSortBy, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
