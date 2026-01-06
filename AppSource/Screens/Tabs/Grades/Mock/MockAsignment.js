import { ImageBackground, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { images } from '../../../../Constants/images'
import Toptext from '../../../../Component/Toptext'
import { colors } from '../../../../Constants/colors'
import Button from '../../../../Component/Button'

const MockAsignment = ({ navigation }) => {
    return (
        <ImageBackground source={images.appBg} style={{ flex: 1 }}>
            <Toptext title={"Mock Assignment"} a={true} navigation={navigation} />

            <View style={styles.pView}>
                <View style={{ height: 300, backgroundColor: '#fff', opacity: .1,borderRadius:10 }} />
                <View style={{ height: 300,position: 'absolute', width: '100%' }}>
                    <View style={{ paddingHorizontal: 12 ,paddingTop:14}}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Text style={{ fontSize: 16, fontFamily: colors.BOLD, color: '#fff' }}>s</Text>
                            <Text style={{color:'grey'}}>+ Add</Text>
                        </View>
                        {["1", "2", "3", "4"].map((item) => {
                            return (
                                <View style={styles.asignmentView}>
                                    <View style={styles.field}>
                                        <Text style={{ bottom: 6,
                                            fontSize:12,
                                            fontFamily: colors.REGULAR,color:'#fff',paddingLeft:2 }}>Assignment #1</Text>
                                    </View>
                                    <TextInput
                                    
                                        style={{
                                            height: 30, width: 50,
                                            borderRadius: 10,
                                            top: 4,
                                            backgroundColor: colors.senderColor
                                        }}
                                    />
                                </View>
                            )
                        })}


                    </View>

                </View>
            </View>
            <View style={styles.pView}>
                <View style={{ height: 200, backgroundColor: '#fff', opacity: .1,borderRadius:10 }} />
                <View style={{ height: 200,position: 'absolute', width: '100%' }}>
                    <View style={{ paddingHorizontal: 12 ,paddingTop:14}}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Text style={{ fontSize: 16, fontFamily: colors.BOLD, color: '#fff' }}>Minor Grades</Text>
                            <Text style={{color:'grey'}}>+ Add</Text>
                        </View>
                        {["1", "2"].map((item) => {
                            return (
                                <View style={styles.asignmentView}>
                                    <View style={styles.field}>
                                        <Text style={{ bottom: 6,
                                            fontSize:12,
                                            fontFamily: colors.REGULAR,color:'#fff',paddingLeft:2 }}>Assignment #1</Text>
                                    </View>
                                    <TextInput
                                    
                                        style={{
                                            height: 30, width: 50,
                                            borderRadius: 10,
                                            top: 4,
                                            backgroundColor: colors.senderColor
                                        }}
                                    />
                                </View>
                            )
                        })}


                    </View>

                </View>
                <Button 
                title={"Done"}
                onPress={()=>navigation.navigate("MockAsignment2")}
                style={{marginTop:20}}
                />
            </View>
        </ImageBackground>
    )
}

export default MockAsignment

const styles = StyleSheet.create({
    field: {
        height: 30,
        // backgroundColor: 'green',
        borderBottomWidth: 1,
        borderBottomColor: 'grey',
        justifyContent: 'flex-end',
        width: '80%'
    },
    pView:{margin:10,marginHorizontal:16},
    asignmentView: {
        flexDirection: 'row',
        marginVertical: 24,
        marginTop: 10,

        justifyContent: 'space-between', alignItems: 'center'
    }
})