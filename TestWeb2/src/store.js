import { configureStore } from "@reduxjs/toolkit";
import colorChangeReducer from './slices/colorThemeSlice.js';

const store = configureStore({
  reducer: {
    colorChange: colorChangeReducer,
  }
});

export default store;
