import { ImageBackground, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Toptext from '../../../../Component/Toptext'
import { images } from '../../../../Constants/images'
import ChatComp from '../../../../Component/ChatComp'
import { colors } from '../../../../Constants/colors'

const Chatscreen = ({ navigation }) => {
    return (
        <ImageBackground source={require("../../../../Assets/chatBg.png")} style={{ flex: 1 }}>
            <View style={{ height: 3 }} />
            <View style={{
                flex: 1, 
                backgroundColor:'#030016',
                // backgroundColor: 'rgba(255,255,255,0.09)',
                 margin: 15,
                borderRadius:20
            }}>
               
            
                <ChatComp  navigation={navigation}/>
            </View>


        </ImageBackground>
    )
}

export default Chatscreen

const styles = StyleSheet.create({})