import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { graderstyle } from '../Screens/Tabs/Grades/styles'
import { colors } from '../Constants/colors'

const HeadText = ({ onPress, title, state, idx, planer }) => {
    return (
        <View style={[styles.topView,{bottom:planer ? 15 :0}]}>
            <Text onPress={onPress} style={[graderstyle.text2, {
                borderBottomWidth: 0, fontFamily: state == idx ? colors.MEDIUM : colors.REGULAR,
                color: state == idx ? '#fff' : '#cbd5e1',
            }]}>{title}</Text>
            <View style={[styles.topView2, {
                backgroundColor: state == idx ? colors.buttoncolo : null,
                width: planer ? 140 : 60
            }]}>

            </View>
            {/*  */}
        </View>
    )
}

export default HeadText

const styles = StyleSheet.create({
    topView: {
        height: 30,
        width: 100,
        // backgroundColor:'green',
        alignItems: 'center',
        // flexDirection:'row',
        // justifyContent:'flex-end',
        margin: 10,
    },
    topView2: {
        height: 5,
        bottom: 5,

        borderRadius: 10,
        width: 60,
        backgroundColor: 'red',
        margin: 10,
    }
})