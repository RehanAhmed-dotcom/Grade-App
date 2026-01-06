import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { moreStyle } from '../Screens/Tabs/More/styles'
import { images } from '../Constants/images'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { colors } from '../Constants/colors'
const Settingcomp = ({ index, navigation }) => {
    return (
        <TouchableOpacity
            onPress={() => {
                if (index == 0) {
                    navigation.navigate("Privacy")
                } else if (index == 1) {
                    navigation.navigate("Terms")
                }
                else if (index == 2) {
                    navigation.navigate("Account")
                }
                else if (index == 3) {
                    navigation.navigate("About")
                }
                

            }}
            style={{ margin: 6 }}>
            <View style={[moreStyle.card, { opacity: 0.09 }]} />
            <View style={moreStyle.absoluteCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center',left:15 }}>
                    <Image source={index == 0 ? images.Privacy : index == 1 ? images.Terms : index == 2 ? images.info : index == 3 ? images.aboutus : index == 4 ?  images.setting:images.AboutDev} style={moreStyle.iconstyle} />
                    <Text style={{ color: '#fff', paddingLeft: 10, fontFamily: colors.MEDIUM, fontSize: 14 }}>{index == 0 ? "Privacy Policy" : index == 1 ? 'Terms of services' : index == 2 ? 'Account Info' : index == 3 ? 'About Us' : null}</Text>
                </View>
                <Icon name={"arrow-forward-ios"} size={16} color={"white"} style={{right:15}}/>
            </View>

        </TouchableOpacity>
    )
}

export default Settingcomp

const styles = StyleSheet.create({})