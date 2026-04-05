import { configureStore } from '@reduxjs/toolkit'
import languageReducer from "../redux_store/features/global_language/languageSlice"
import themeReducer from "../redux_store/features/global_language/themeSlice"

export const store = configureStore({
  reducer: {
    language: languageReducer,
    theme: themeReducer,
  },
})