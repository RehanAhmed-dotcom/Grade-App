import { View, Text, FlatList, Image, StyleSheet, Dimensions, TouchableOpacity, ShadowPropTypesIOS } from 'react-native'
import React from 'react'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { color } from 'react-native-reanimated';
import * as Progress from 'react-native-progress';
import { colors } from '../Constants/colors';
import Icon from 'react-native-vector-icons/SimpleLineIcons'
// import {
//     LineChart,
//     BarChart,
//     PieChart,
//     ProgressChart,
//     ContributionGraph,
//     StackedBarChart
//   } from "react-native-chart-kit";
  import { BarChart, LineChart, PieChart } from "react-native-gifted-charts"


export default function ProgressChartBar({ onPress,
    onPress2, 
    state,
    item,
    formattedTotalGrades1,
    formattedTotalGrades2,
    formattedTotalGrades3,
    formattedTotalGrades4,
    saveChange,
    apidata,

}) {


    const data = {
        MP1: 2.1,
        MP2: 3.6,
        MP3: 2.8,
        MP4: 3.8,
      };
      

    // const data=[ {value:50}, {value:80}, {value:90}, {value:30} ]
    // const barData = [
    //     {value: 30, label: 'MP1'},
    //     {value: 80, label: 'MP2', frontColor: '#177AD5'},
    //     {value: 110, label: 'MP3', frontColor: '#177AD5'},
    //     {value: 180, label: 'MP4'},
      
    // ];
    // const data = [
    //     {value: 20, label: 'M'},
    //     {value: 30, label: 'T'},
    //     {
    //       value: 50,
    //       label: 'W',
    //       topLabelComponent: () => (
    //         <Text style={{color: 'blue', fontSize: 18, marginBottom: 6}}>50</Text>
    //       ),
    //     },
    //     {value: 40, label: 'T'},
    //     {value: 30, label: 'F'},
    //   ];
    
    const barData = Object.keys(data).map((markingPeriod) => ({
        value: data[markingPeriod],
        label: markingPeriod,
        topLabelComponent: () => (
          <Text style={styles.bartext}>{data[markingPeriod]}</Text>
        ),
      }));

    return (
        <View style={styles.mainViewProgressBar}>
            <View style={styles.TextandReport}>
                <TouchableOpacity onPress={onPress2} style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={[styles.TextWeeklyreport, { paddingLeft: 10 }]}>Weighted GPA over year</Text>
                    <Icon name={state ? "arrow-down" : 'arrow-up'} color={"#fff"} style={{ top: 5, left: 7 }} size={12} />
                </TouchableOpacity>
                <Text style={[styles.TextWeeklyreport, { paddingRight: 12 }]}>{!saveChange? apidata?.unweightedGPA:saveChange == 'b'? apidata?.unweightedGPA:saveChange =='a'? apidata?.weightedGPA:null}</Text>
            </View>
            {state ? <View style={styles.dropdownView}>
                <View style={{ bottom: hp(1) }}>
                    <Text onPress={()=>onPress("a")} style={[styles.TextWeeklyreport, {...styles.newTxt,fontSize:12}]}>Weighted GPA over year</Text>
                    <View style={{width:wp(40),backgroundColor:'white',borderWidth:0.5,marginTop:10,top:1}}></View>

                    <Text onPress={()=>onPress("b")} style={[styles.TextWeeklyreport, { fontFamily: colors.REGULAR,fontSize:12 }]}>Unweighted GPA over year</Text>
                </View>

            </View> : null}


            <View style={{ marginTop:20}}>
            <BarChart
             barWidth={49}
            showFractionalValues
            showYAxisIndices={0}
            showXAxisIndices={0}
            barBorderRadius={8}
            dashGap={0}
            // hideRules
            noOfSections={5}
            data={barData}
            // showGradient
            frontColor={'#1B6BB0'}
            gradientColor={'#FFEEFE'}
            backgroundColor={colors.PrimaryColor}
        />
    </View>

            {/* <View style={styles.ProgressBarViewMain}>
                <View style={styles.secondViewMainprogresss}>
                    <View style={styles.lineParent}>
                        <Text style={styles.TextPerrcenttageText}>5.5</Text>
                        <View style={styles.lineView} />
                    </View>
                    <View style={styles.lineParent}>
                        <Text style={styles.TextPerrcenttageText}>5.0</Text>
                        <View style={styles.lineView} />
                    </View>
                    <View style={styles.lineParent}>
                        <Text style={styles.TextPerrcenttageText}>4.5</Text>
                        <View style={styles.lineView} />
                    </View>
                    <View style={styles.lineParent}>
                        <Text style={styles.TextPerrcenttageText}>4.0</Text>
                        <View style={styles.lineView} />
                    </View>
                    <View style={styles.lineParent}>
                        <Text style={styles.TextPerrcenttageText}>-3.5</Text>
                        <View style={styles.lineView} />
                    </View>
                    <View style={styles.lineParent}>
                        <Text style={styles.TextPerrcenttageText}>3.0</Text>
                        <View style={[styles.lineView, { marginLeft: 14 }]} />
                    </View>


                </View>

                {["1", "2", "3", "4"].map((item, index) => {
                    return (
                        <View style={styles.ProgressBarmain2}>
                            <View style={styles.ViewMain3Progress}>
                                <View style={[styles.ViewMain4Progress, { height: index == 0 ? hp(0) : index == 1 ? hp(0) : index == 2 ? hp(0) : index == 3 ? hp(0) : null }]}></View>
                            </View>
                            <Text style={styles.TextMainSatDay}>M1</Text>
                        </View>
                    )
                })}












            </View> */}

        </View>
    )
}


const styles = StyleSheet.create({

    TextPerrcenttageText2040: {
        fontSize: 10,
        fontFamily: 'Poppins-Medium',
        color: '#05C882'
    },
    lineParent: {
        flexDirection: 'row',
        // paddingVertical: hp(2),
        alignItems: 'center'
    },



    ViewMain4Progress: {
        height: hp(6),
        backgroundColor: colors.buttoncolo,
        width: 50,
        bottom: hp(1.2),
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        flexDirection: 'column',
        // justifyContent: 'flex-end',


    },
    newTxt: {
        fontFamily: colors.REGULAR,
    },
    dropdownView:{
        paddingVertical: 10,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        borderRadius: 10,
        // alignSelf:'center',
        alignItems: 'center',
        bottom: hp(1),
        marginLeft: hp(1.5),
        width: hp(25)
    },
    TextMainSatDay: {
        fontSize: 12,
        marginTop: 8,
        fontFamily: colors.MEDIUM,
        color: '#fff'
    },
    ViewMain3Progress: {
        height: hp(18.4),
        width: wp(15),
       // borderBottomWidth: 1,
        // backgroundColor: 'white',
        borderRadius: 10,
        // elevation: 2,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 0.5,
        },
        shadowRadius: 1,
        shadowOpacity: 0.5,
        // alignItems: 'flex-end',
        justifyContent: 'flex-end',

    },

    ProgressBarmain2: {
        // width: wp(0),
        height: hp(22),
        // flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',


    },
    lineView: {
        height: .5,
        marginLeft: 10,
        borderBottomWidth: .3,
        borderBottomColor: 'grey',
        width: Dimensions.get("screen").width - wp(23)
    },
    TextPerrcenttageText: {
        fontSize: 10,
        fontFamily: colors.REGULAR,
        color: 'white'
    },
    secondViewMainprogresss: {
        width: wp(10),
        height: hp(18),

        flexDirection: 'column',
        justifyContent: 'space-between',
        //backgroundColor: 'yellow',
        alignSelf: 'center'

    },
    ProgressBarViewMain: {
        width: wp(88),
        height: hp(18),
        paddingHorizontal: 10,
        //backgroundColor: 'green',
        alignSelf: 'center',
        // alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },


    mainViewProgressBar: {
        // width: wp(1,
        marginTop: 6,
        height: hp(42),

        backgroundColor: 'rgba(255,255,255,0.06)',
        borderRadius: 10,
        // width:120,
        // width: hp(51),
        // elevation: 2,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 0.5,
        },
        shadowRadius: 1,
        shadowOpacity: 0.5,
    },
    TextandReport: {
        width: wp(90),
        height: hp(7),
        // height: hp(30),
        //backgroundColor: 'red',
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: 'center',
        alignSelf: 'center',

    },

    TextWeeklyreport: {
        fontSize: 14,
        top: 4,
        fontFamily: colors.BOLD,
        color: '#fff'
    },
    bartext:{color: '#fff', 
    fontSize: 12,
     marginBottom: 4,
     fontFamily:colors.REGULAR,
    //  backgroundColor:'red'
    }

});