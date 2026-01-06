import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { colors } from '../Constants/colors'

const TabsComp = ({ img, title, focused }) => {
    return (
        <View style={{ alignItems: 'center' }}>
            <Image source={img} style={[styles.iconstyle, { tintColor: focused ? "#fff" : 'grey' }]} />
            <Text style={{
                fontSize: 10,
                color: focused ? "white" : "grey",
                fontFamily: focused ? colors.BOLD : colors.REGULAR
            }}>{title}</Text>
        </View>
    )
}

export default TabsComp

const styles = StyleSheet.create({
    iconstyle: {
        height: 20,
        width: 20,
        bottom: 2,
        resizeMode: 'contain'
    }
})