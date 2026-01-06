import {  StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ParentNav from './AppSource/Navigators/Index'
import { Provider } from 'react-redux'
import { PersistGate } from 'reduxjs-toolkit-persist/integration/react'
import { persistStore } from 'reduxjs-toolkit-persist'
import Mystore from './AppSource/Redux_toolkit/MyStore'


let persistor=persistStore(Mystore)

const App = () => {

 
  
  return (



    
    <View style={{flex:1}}>
      <Provider store={Mystore}>
        <PersistGate persistor={persistor}>
      <StatusBar backgroundColor={"#030016"}/>
      <ParentNav />
      </PersistGate>
      </Provider>

    </View>
  )
  
}

export default App

const styles = StyleSheet.create({})