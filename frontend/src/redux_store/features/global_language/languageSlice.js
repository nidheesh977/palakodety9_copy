import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: "english",
}

export const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    updateLanguage: (state, action) => {
      state.value = action.payload
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateLanguage } = languageSlice.actions

export default languageSlice.reducer