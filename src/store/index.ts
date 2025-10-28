import { configureStore } from '@reduxjs/toolkit';
import {
  authSlice,
  productsSlice,
  categoriesSlice,
  userSlice,
} from './slices';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    products: productsSlice,
    categories: categoriesSlice,
    user: userSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;