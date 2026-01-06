import { ImageBackground, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { images } from '../../../../Constants/images'
import Toptext from '../../../../Component/Toptext'
import HeadText from '../../../../Component/HeadText'
import { moreStyle } from '../../More/styles'
import { colors } from '../../../../Constants/colors'
import Card from '../../../../Component/Card'
import { appSheet } from '../../../../Constants/stylesheet'

const Attendance = ({ navigation }) => {
    const [state, setstate] = useState("0")
    const setState = (a) => {
        setstate(a)
    }
    return (
        <View style={{ backgroundColor: colors.PrimaryColor, flex: 1 }}>
            <Toptext
                title={"Attendance"}
                navigation={navigation}
                a={true}
            />
            <View style={[appSheet.container, { marginTop: 20 }]}>
                <View style={{
                    flexDirection: 'row', alignItems: 'center',
                    bottom: 30,
                    justifyContent: 'space-around'
                }}>
                    {["All", "Absent", "Present"].map((item, index) => {
                        return (
                            <HeadText
                                title={item}
                                state={state}
                                idx={index}
                                onPress={() => setState(index)}
                            />
                        )
                    })}

                </View>
                {['1', "2", "3", "4"].map((item) => {
                    return (
                        <TouchableOpacity style={{bottom:30}} onPress={() => navigation.navigate("BellSchedule")}>
                            <View style={{
                                flexDirection: 'row',
                                height: 100,
                                // bottom:10,
                                // margin: 10,
                                marginHorizontal: 10,
                                marginTop: 20,
                                paddingHorizontal: 10,
                                borderRadius: 10,
                                opacity: .1,
                                backgroundColor: colors.white,
                                alignItems: 'center',
                                justifyContent: 'space-between'

                            }} />
                            <View style={[moreStyle.absoluteCard, { top: '16%', height: 100, width: '95%', alignSelf: 'center' }]}>
                                <View>
                                    <Text style={{ fontSize: 16, color: '#fff', fontFamily: colors.REGULAR }}>Half Day Application</Text>
                                    <Text style={{ fontSize: 16, color: '#fff', fontFamily: colors.BOLD }}>Wed,Dec 16, 23</Text>
                                    <Text style={{
                                        fontSize: 14, color: '#fff',
                                        marginTop: 10,
                                        fontFamily: colors.REGULAR
                                    }}>Casual</Text>
                                </View>
                                <View>
                                    <View style={{
                                        height: 30, width: 70, borderWidth: .2,
                                        backgroundColor: colors.senderColor,
                                        alignItems: 'center', justifyContent: 'center',
                                        borderRadius: 20
                                    }}>
                                        <Text style={{ color: '#fff', fontFamily: colors.REGULAR, fontSize: 14 }}>{"Absent"}</Text>
                                    </View>
                                </View>

                            </View>
                        </TouchableOpacity>
                    )
                })}
            </View>
        </View>
        // <ImageBackground source={images.checkListbg} style={{ flex: 1 }}>
        //     <Toptext
        //         title={"Attendance"}
        //         navigation={navigation}
        //         a={true}
        //     />


        // </ImageBackground>
    )
}

export default Attendance

const styles = StyleSheet.create({})