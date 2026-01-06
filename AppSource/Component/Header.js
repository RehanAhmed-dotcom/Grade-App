import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'


const Header = ({ icon1, icon2, icon3,style,cardstyle,cardstyle1,home,style1,cardiconstyle,navigation,onPress,Home}) => {
   
   
   
    return (
        <View style={styles.header}>
            <View>
                {icon1 && <TouchableOpacity onPress={()=>navigation.navigate("Account")} style={[styles.profilecircle,{}]}>
                    <Image source={icon1} style={[styles.userimg,{borderRadius:100}]} />
                </TouchableOpacity>}
            </View>
            <View style={{ flexDirection: 'row' }}>
                {icon2 && <TouchableOpacity onPress={()=>navigation.navigate("Planner")} style={[styles.profilecircle1, { marginRight: 6, backgroundColor: '#403F3F',...cardstyle }]}>
                    <Image source={icon2} style={[styles.icons,{...style}]} />
                </TouchableOpacity>}
                {icon3 && 
                <View>
                <View style={[styles.profilecircle1, { 
                    opacity:.4,
                    // marginLeft:cardiconstyle ? 20:0,
                    backgroundColor: '#403F3F',...cardstyle }]}>

                   
                </View>
                <TouchableOpacity 
                // onPress={()=>navigation.navigate("Attendace")} 
                style={{position:'absolute',top:4,left:5}}>
                <Image source={icon3} style={[styles.icons,{...style,...cardiconstyle}]} />
                    </TouchableOpacity>
                </View>
                }
            </View>

        </View>

    )
}

export default Header

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        justifyContent: 'space-between'
    },
    profilecircle: {
        height: 45,
        alignItems: 'center',
        justifyContent: 'center',
        width: 45,
        borderRadius: 25,
        resizeMode:'contain',
        // borderWidth: 1,
        // borderColor: '#fff'
        alignItems:'center',
        justifyContent:'center'
    },
    profilecircle1: {
        height: 30,
        alignItems: 'center',
        justifyContent: 'center',
        width: 30,
        borderRadius: 20,
        // borderWidth: 1,
        // borderColor: '#fff'
    },
    userimg: {
        height: 39,
        width: 38,
        right:5
    },
    icons: {
        height: 20,
        width: 20
    }
})