import User_Slice from "./User_Slice";
import persistReducer from "redux-persist/es/persistReducer";
import storage from "@react-native-async-storage/async-storage";
import DataSlice from "./DataSlice";
import { combineReducers, configureStore } from "@reduxjs/toolkit";

let persistConfig = {
    key: 'root',
    storage,
    whitelist:['user','data']
  };
  let rootReducer=combineReducers({
    user:User_Slice,
    data:DataSlice
  
  });
  let persistedReducer=persistReducer(persistConfig, rootReducer)

const Mystore = configureStore({
    reducer:persistedReducer
});
export default Mystore