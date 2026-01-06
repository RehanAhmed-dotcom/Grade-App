import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { colors } from '../Constants/colors'
import { graderstyle } from '../Screens/Tabs/Grades/styles'
import * as Progress from 'react-native-progress';
import GradPredictorComp from './MoreTab/GradPredictorComp';
import { moreStyle } from '../Screens/Tabs/More/styles';

const GradesCard = ({ item, gradePredictor, navigation, idx, mobile, non, graded, gradePredictorMinor }) => {
    // console.log("id data::::::::::::::::::::::::xx", item)

    const splitText = item?.name?.split(/(- \d+)/);
    splitText?.reverse()
    // console.log('lmds,ksm',splitText)

    return (
        <TouchableOpacity onPress={() => 
        {navigation.navigate('MobileAppScreen',{item})}} 
        style={{ marginTop: 15,}}>
            <View style={moreStyle.card} />
            <View style={[moreStyle.absoluteCard]}>
            <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',width:'100%'}}>
            <View style={{
         
                    left:10
                }}>
                    <View style={{flexDirection:'row',}}>
                      <Text style={[graderstyle.text,{right:10,padding:5,fontSize:14,}]}>{splitText[0]}</Text>
                      {/* <Text style={[graderstyle.text,{right:25,padding:10}]}>{'splitText[0]'}</Text> */}
                    </View>     
                     <Text style={[graderstyle.text,{fontSize:12, fontFamily:colors.REGULAR,left:12}]}>{splitText[2] + splitText[1]}</Text>
                     {/* <Text style={graderstyle.text}>{`splitText[2] + splitText[1]`}</Text> */}
              
                </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center',right:10}}>
                        {/* {!mobile && idx != 1 && idx != 3 && idx != 4 ? <View>
                            <View style={[styles.rateBox, {
                                backgroundColor: idx == 2 ? "#ef4444" : "#059669",
                                marginTop: 0
                            }]}>
                                <Text style={{
                                    fontFamily: colors.MEDIUM,
                                    color: colors.white,
                                    fontSize: 12
                                }}>{idx == 2 ? "-2.84" : "+2.84"}</Text>
                            </View>

                        </View> 
                        :
                            gradePredictorMinor && idx != 1 ?
                                <View>
                                    <View style={[styles.rateBox, {
                                        backgroundColor: idx == 1 ? "#ef4444" : "#059669",
                                        marginTop: 0
                                    }]}>
                                        <Text style={{
                                            fontFamily: colors.MEDIUM,
                                            color: colors.white,
                                            fontSize: 12
                                        }}>{"-2.84"}</Text>
                                    </View>

                                </View> :
                                null} */}
                        <GradPredictorComp
                            non={non}
                            graded={graded}
                            gradePredictorMinor={gradePredictorMinor}
                            gradePredictor={gradePredictor}
                            idx={idx} 
                            item={item}/>
                    </View>
            </View>

            </View>

        </TouchableOpacity>
    )
}


export default GradesCard

const styles = StyleSheet.create({
    rateBox: {
        height: 25,
        marginTop: "60%",
        marginRight: 10,
        alignItems: 'center',
        justifyContent: 'center',
        width: 50, backgroundColor: '#059669',
        borderRadius: 15
    }
})