import { createSlice } from '@reduxjs/toolkit';

const changebgColor = createSlice({
  name: "colorChange",
  initialState: {value: "white"},
  reducers: {
    bgChange: (state)  => {
      if(state.value === "white"){
        state.value = "#070c12";
      }else{
        state.value = "white";
      }
    },

    setColor: (state, action) => {
      state.value = action.payload; 
    }
  },
});

export const { bgChange, setColor } = changebgColor.actions;
export default changebgColor.reducer;
