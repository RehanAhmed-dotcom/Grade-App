import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
// import CheckBox from 'react-native-check-box'
import CheckBox from '@react-native-community/checkbox';
import { colors } from '../Constants/colors'
import Icon from 'react-native-vector-icons/Octicons'
const CheckBoxComp = ({ onClick, isChecked, item,isSelected,cate,}) => {
    // console.log('title',item)
    // console.log('cate',cate)

    return (
        <View>
            <TouchableOpacity onPress={onClick} style={{ marginTop: 10, flexDirection: 'row', paddingVertical: 6,}}>
                <View style={{
                    height: 25, width: 25,
                    borderRadius: 8,
                    borderWidth: 2,
                    backgroundColor:isChecked == '1'?colors.buttoncolo : null,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderColor:isChecked == '1'?'transparent' : '#fff', marginVertical: 4
                }}>
                    {isChecked == '1'? <Icon name={"check"} size={16} color={"#fff"} /> : null}

                </View>
                <Text
                    numberOfLines={1}
                    style={{
                        width: "90%",
                        top: 7,
                        color: colors.white,
                        fontFamily: colors.REGULAR,
                        textDecorationLine: item.category == cate && isChecked == '1'?'line-through' : 'none',
                        fontSize: 14,
                        paddingLeft: 8,
                    }}>{item.category == cate?item.detail:null}</Text>

            </TouchableOpacity>
            {/* <View style={{flexDirection:'row',alignItems:'center',paddingVertical:12}}>
            <CheckBox
            style={{marginTop:20}}
                disabled={false}
                value={isChecked}
                boxType="circle"
                onFillColor={isChecked ? "red" :'blue'}
                tintColor="red"
             
                onValueChange={(newValue) => onClick(newValue)}
            />
            <Text style={{color:colors.white,top:12,
                paddingLeft:4}}>{title}</Text>
            </View> */}

            {/* <CheckBox
                style={{ marginTop: 10, paddingVertical: 10 }}
                onClick={onClick}
                isChecked={isChecked}
                rightText={title}
                checkedCheckBoxColor={colors.buttoncolo}
                uncheckedCheckBoxColor={colors.white}
                
                checkBoxColor={'white'}
                rightTextStyle={{
                    color: '#fff',
                    fontSize: 12,
                    fontFamily: colors.REGULAR
                }}
            /> */}
        </View>
    )
}

export default CheckBoxComp

const styles = StyleSheet.create({})