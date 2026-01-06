import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { homestyle } from '../Screens/Tabs/Home/styles'
import { images } from '../Constants/images'
import Header from './Header'
import { colors } from '../Constants/colors'

const CardList2 = ({ item, a, sTime, idx }) => {

console.log('object::::::',item.time)
const average = item?.done /item?.data?.length * 100


    return (
        <View>
            <View style={[homestyle.card, {
                left: idx == 1 ? 10 : 9,

                width: 150, alignSelf: 'center'
            }]} />
            <View style={{
                position: 'absolute',
                width: 100,
                alignSelf: 'center',
                // backgroundColor: 'red',
                top: 16,
                left: 15
            }}>
                <Text style={[homestyle.nametext, { left: 10 }]}>{idx == 0 ? "Studies Done":idx == 1 ?"Total study time":null}</Text>
                <View style={[homestyle.cardData, { width: '95%', }]}>
                    <Text style={[homestyle.nametext, { 
                        right:idx == 0 ? 24:6,
                        bottom:idx == 1 ? 6 : 6,

                        color: '#fff', fontSize: 24, fontFamily: colors.BOLD }]}>{idx == 0 ?item?.done:idx == 1? average?.toFixed(2):null}</Text>
                    {!sTime ?
                        <View style={{ left: 10 }}>

                            <Header icon3={images.Arrow} style={homestyle.iconstyle}
                                cardiconstyle={{ top: 3, left: 2 }}
                            />
                        </View>
                        : null}
                </View>
            </View>

        </View>

    )
}

export default CardList2

const styles = StyleSheet.create({})