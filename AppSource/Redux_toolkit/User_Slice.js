import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  stay: false,
};
const User_Slice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
    },
    logoutUser: (state) => {
      state.user = null;
    },
    staylogged: (state, action) => {
      state.stay = action.payload;
    },
   
  }
});

export const { setUser,logoutUser,markAsSeen,staylogged} = User_Slice.actions;

export default User_Slice.reducer;