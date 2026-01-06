import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { loginStyle } from '../Screens/Authscreens/Login/styles'

const FieldCard = ({ style }) => {
    return (
        <View style={[loginStyle.absouluteCard, { ...style }]} />

    )
}

export default FieldCard

const styles = StyleSheet.create({})