import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'
import { colors } from '../Constants/colors'
import Icon from 'react-native-vector-icons/AntDesign'
const Input = ({
    placeholder,
    onChangeText,
    value,
    placeholderTextColor,
    style,
    a,
    myIcon,
    editable,
    secureTextEntry,
    eyeIconstyle

}) => {
    return (
        <View style={styles.container}>
            <TextInput
                value={value}
                onChangeText={onChangeText}
                editable={editable}
                secureTextEntry={secureTextEntry}
                placeholder={placeholder}
                numberOfLines={4}
                multiline={true}
                placeholderTextColor={placeholderTextColor}
                style={[styles.field, { ...style }]}
            />
            {a ? <View style={[styles.eyestyle,{...eyeIconstyle}]}>
                {myIcon}
                {/* <Icon name={"search1"} color={"white"} size={22} /> */}
            </View> : null}
        </View>
    )
}

export default Input

const styles = StyleSheet.create({
    container: {
        // flex: 1
    },
    eyestyle: { position: 'absolute', top: 32, left: 25 },
    field: {
        height: 55,
        paddingLeft: 10,
        fontFamily: colors.REGULAR,
        margin: 15,
backgroundColor:'rgba(255,255,255,0.05)',
        fontSize: 14,
        borderWidth: .3,
        borderColor: 'red',
        borderRadius: 5,
        color: '#fff'
    }
})