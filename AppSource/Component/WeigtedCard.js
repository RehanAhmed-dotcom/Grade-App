import { StyleSheet, Text, View, Image, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import { moreStyle } from '../Screens/Tabs/More/styles'
import { images } from '../Constants/images'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { colors } from '../Constants/colors'
const WeightedCard = ({ index, navigation, newshedule, newshedule1, weigted, attendace, more, onPressModal }) => {
    return (
        <TouchableOpacity
        onPress={()=>onPressModal("close")}
        
            style={{ margin: 6 }}>
            <View style={[moreStyle.card, { opacity: 0.09 }]} />
            <View style={moreStyle.absoluteCard}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {newshedule ?
                        <View>

                        </View>

                        :
                        newshedule1 ? <View>
                            <View style={{
                                height: 40, width: 40,
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 5, backgroundColor: 'red'
                            }}>
                                <Text style={{ fontSize: 16, color: '#fff', fontFamily: colors.BOLD }}>{index == 0 ? "1" : index == 1 ? "2" : index == 2 ? "3" : index == 3 ? "4" : null}</Text>
                            </View>
                        </View> :
                            <Image source={index == 0 ? images.signal : index == 1 ? images.search : index == 2 ? images.person : index == 3 ? images.clock : index == 4 ? images.world : index == 5 ? images.setting : images.setting} style={moreStyle.iconstyle} />}
                    {newshedule ? <View style={{ paddingLeft: 4 }}>
                        <Text style={{ color: '#fff', fontFamily: colors.BOLD }}>{index == 0 ? "Mobile App Programming" : index == 1 ? "English Composition" : index == 2 ? "Mobile App Programming" : index == 3 ? "Ap Ecconomics" : null}</Text>
                        {attendace ? <Text style={{ color: '#fff', fontFamily: colors.REGULAR, marginTop: 5 }}>{"CATE27600B - 1"}</Text>
                            : <Text style={{ color: '#fff', fontFamily: colors.REGULAR, marginTop: 5 }}>{index == 0 ? "United state History 500" : index == 1 ? "United state History 500" : index == 2 ? "United state History 500" : index == 3 ? "United state History 500" : null}</Text>
                        }
                    </View> : newshedule1 ? <View style={{ paddingLeft: 10 }}>
                        <Text style={{ color: '#fff', fontFamily: colors.BOLD }}>{index == 0 ? "Ap Ecconomics" : index == 1 ? "Ap English Litrature" : index == 2 ? "Ap Ecconomics" : index == 3 ? "Ap Ecconomics" : null}</Text>
                        <Text style={{ color: '#fff', fontFamily: colors.REGULAR, marginTop: 5 }}>{index == 0 ? "United state History 500" : index == 1 ? "United state History 500" : index == 2 ? "United state History 500" : index == 3 ? "United state History 500" : null}</Text>
                    </View> :

                        <Text style={{ color: '#fff', paddingLeft: 6, fontFamily: colors.REGULAR, fontSize: 14 }}>{index == 0 ? "Progress report" : index == 1 ? 'Grade Predictor' : index == 2 ? 'Contact Teacher' : index == 3 ? 'Study Timer' : index == 4 ? 'Pomodoro' : index == 5 ? 'Settings' : index == "6" ? "Attendance" : null}</Text>}
                </View>
                {more ? <View>

                </View> : attendace ? <View style={{
                    height: 30, width: 70,
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: index == 0 ? "#38BDF8" : index == 1 ? "#4ADE80" : index == 2 ? "#EF4444" : index == 3 ? "#FBBF24" : '#fff'
                }}>
                    <Text style={{
                        color: '#fff',
                        fontSize: 12,
                        fontFamily: colors.BOLD
                    }}>{index == 0 ? "Unexcuse" : index == 1 ? "Present" : index == 2 ? "Absent" : index == 3 ? "Excuse" : null}</Text>

                </View> :

                    <Text style={{
                        color: '#fff',
                        fontSize: 12,
                        fontFamily: colors.REGULAR
                    }}>2.55</Text>}

            </View>

        </TouchableOpacity>
    )
}

export default WeightedCard

const styles = StyleSheet.create({})