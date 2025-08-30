import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../slices/counterSlice';
import labPersonaReducer from '../slices/labPersonaSlice';

const store = configureStore({
  reducer: {
    counter: counterReducer,
    labPersona: labPersonaReducer,
  },
});

export default store;
