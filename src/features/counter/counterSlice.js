import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  count: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increase: (state, action) => {
      state.count++;
    },
    decrease: (state, action) => {
      state.count--;
    },

    addNumber: (state, action) => {
      state.count += action.payload;
    },
  },
});

export const { increase, decrease, addNumber } = counterSlice.actions;

export default counterSlice.reducer;
