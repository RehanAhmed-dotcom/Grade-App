// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'
// import LinearGradient from 'react-native-linear-gradient';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp, heightPercentageToDP } from 'react-native-responsive-screen';
// import { colors } from '../Constants/colors';

// const Card = (props) => {
//     return (
//         <View>
//             {props.a != true ? <LinearGradient
//                 start={{ x: .5, y: .5 }} end={{ x: .5, y: 1 }}
//                 colors={['#121123', 'darkgrey']} style={styles.linearGradient}>
//                 {props.children}
//             </LinearGradient> :
//                 <View style={[styles.card, { ...props.style }]}>
//                     {props.children}
//                 </View>}


//         </View>

//     )
// }

// export default Card

// const styles = StyleSheet.create({
//     card: {

//         flex: 1, 
//         backgroundColor: colors.senderColor,
//         // backgroundColor:'rgba(255, 255, 255, 0.06)',
//         marginTop: 10,
//         borderTopLeftRadius: 30, borderTopRightRadius: 30
//     },
//     linearGradient: {
// // height:heightPercentageToDP(60),
//         // paddingLeft: 15,
//         // paddingRight: 15,
//         padding:8,
//         borderRadius: 20,
//         paddingBottom:70
//     },
// })


import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
// import LinearGradient from 'react-native-linear-gradient';
import RadialGradient from 'react-native-radial-gradient';
const Card = (props) => {
    const width = Dimensions.get("screen").width
    // console.log("first", height)
    return (
        
            <View style={[styles.cardcontainer, { ...props.style }]}>
                <View
                    style={{
                        borderTopLeftRadius: 30,
                        borderTopRightRadius: 30,
                        overflow: 'hidden',
                    }}
                >
                    <RadialGradient
                        style={[styles.radialStyle, { ...props.radstyle }]}
                        colors={['#1f2c4b', '#120f24']}
                        stops={[0.5, .5, .5, .5]}
                        center={[props.radstyle ? 180 : 155, props.radstyle ? 300 : 250]}
                        radius={props.radstyle ? 500 : 230}>

                    </RadialGradient>
                    <View style={[styles.opacityView, { ...props.radstyle, ...props.opacityStyle }]} />
                    <View style={{
                        position: 'absolute',
                       
                        alignSelf: 'center'
                    }}>
                        {props.children}
                    </View>



                </View>

            </View>

        // <LinearGradient
        //             start={{ x: .5, y: .5 }} end={{ x: .5, y: 1 }}
        //             colors={['#121123', 'darkgrey']} style={[styles.linearGradient,{height:heightPercentageToDP(50)}]}>
        //             {/* {props.children} */}
        //         </LinearGradient>
    )
}

export default Card

const styles = StyleSheet.create({
    cardcontainer: {
        marginTop: 14,
    },
    radialStyle: {
        width: Dimensions.get("screen").width,
        height: 500,

    },
    opacityView: {
        height: 500, width: Dimensions.get("screen").width, backgroundColor: '#fff',
        opacity: 0.05,
        borderRadius: 10,
        position: 'absolute'
    }
})