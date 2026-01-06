import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'
import React from 'react'
import { colors } from '../Constants/colors'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { images } from '../Constants/images'
import Icon2 from 'react-native-vector-icons/Entypo'
import { heightPercentageToDP } from 'react-native-responsive-screen'

const Toptext = ({ title, navigation, a, chat, newNote, pre, check ,grade,b}) => {
    return (
        <View style={{
            // alignItems:"center",
            flexDirection: chat ? 'row' : newNote ? "row" : pre ? "row" : check ? "row" : 'column',
            justifyContent: chat ? 'space-between' : newNote ? "space-between" : pre ? "space-between" : check ? "center" : 'center',
        }}>
            <View style={styles.topTextParent}>
                {a ? <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.arrowback,{}]}>
                    {chat ?
                        <Image source={images.usercircle} style={{ height: 40, width: 40, borderRadius: 20 }} />
                        : <Icon name={"arrow-back"} color={"#fff"} size={24} style={{bottom:2}} />}
                </TouchableOpacity> : null}
                <Text style={[styles.title, {
                    fontSize:grade == 1? 12:18,
                    bottom: a ? 24 : 0,
                    left: chat ? 60 : newNote ? 130 : pre ? 130 : 0,
                    alignSelf: chat ? 'flex-start' : newNote ? "center" : 'center'
                }]}>{title}</Text>
                {chat ? <Text style={[styles.title, {
                    bottom: a ? 24 : 0,
                    fontFamily: colors.REGULAR,
                    fontSize: 12,
                    left: chat ? 60 : 0,
                    alignSelf: chat ? 'flex-start' : 'center'

                }]}>{'Online'}</Text> : null}
            </View>
            {chat ? <View style={[styles.arrowback, { left: -10 }]}>
                <Icon2 name={"cross"} size={25} color={"#fff"} onPress={() => navigation.goBack()} />
            </View> : null}


            {newNote ? 
            <View style={{
                flexDirection: 'row', paddingBottom: 25,
                top: newNote ? 13 : 24,
                paddingRight: 14
            }}>
                <TouchableOpacity>
                    <Image source={images.backward} style={{ height: 25, width: 25 }} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("Planner")}>
                    <Image source={images.forward} style={{ height: 25, width: 25 }} />
                </TouchableOpacity>

            </View> 
            :

                null}

            {pre ? <View style={{
                flexDirection: 'row', paddingBottom: 25,
                top: pre ? 13 : 24,
                paddingRight: 14
            }}>
                <TouchableOpacity>
                    <Image source={images.refresh} style={{ height: 40, width: 40 }} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate("MockAsignment2")}>
                    <Image source={images.edit} style={{
                        height: 40,
                        marginLeft: 6,
                        width: 40
                    }} />
                </TouchableOpacity>

            </View> : check ?

                <View style={{left:heightPercentageToDP(14),marginTop:6}}>
                    <View style={{height:40,width:40,backgroundColor:'rgba(255,255,255,0.08)',borderRadius:20,alignItems:'center',justifyContent:'center'}}>
                    <Image source={images.filter2} style={{
                        height: 18,
                        width: 18
                    }} />
                        </View>
                  
                </View> :

                null}

        </View>

    )
}

export default Toptext

const styles = StyleSheet.create({
    arrowback: {
        alignSelf: 'flex-start',
        top: 10,
        left: 10,
        height: 40,
        width: 40,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.08)",
        justifyContent: 'center', alignItems: 'center'
    },
    topTextParent: {
        alignItems: 'center',
        justifyContent: "center",
        paddingVertical: 6
    },
    title: {
        fontSize: 18,
        textAlign: 'center',
        // backgroundColor:'red',
        color: colors.white, fontFamily: colors.BOLD
    }
})