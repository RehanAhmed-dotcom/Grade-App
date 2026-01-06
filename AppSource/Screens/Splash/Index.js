import { StyleSheet, Text, ImageBackground } from 'react-native'
import React,{useEffect} from 'react'

const Index = ({navigation}) => {

    useEffect(() => {
      const timeout = setTimeout(() => {
        navigation.navigate("Login")
      }, 1000);
    
      return () => clearTimeout(timeout);
      
      }, []);
    
  return (
    <ImageBackground source={require("../../Assets/gradeSplash.png")} style={{flex:1}}>
    </ImageBackground>
  )
}

export default Index

const styles = StyleSheet.create({})