import { ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { images } from '../../../../../Constants/images'
import { colors } from '../../../../../Constants/colors'
import Toptext from '../../../../../Component/Toptext'

const About = ({navigation}) => {
    return (

        <ImageBackground source={images.about} style={{ flex: 1, paddingHorizontal: 12 }}>
            {/* <ScrollView contentContainerStyle={{flexGrow:1}}> */}
            <Toptext title={"About us"} a={true} navigation={navigation}/>
                
          <View style={{flex:1,marginHorizontal:10}}>

      
            <View style={{ flex: 1.5, justifyContent: 'flex-end' }}>
                <Text style={{ fontSize: 20, fontFamily: colors.BOLD, color: colors.white }}>Welcome to Fluid</Text>
            </View>
            <View style={{ flex:3.5, }}>
                <ScrollView contentContainerStyle={{paddingBottom:40}}>
                <Text style={{ color: '#fff',
                opacity:.7,
                fontFamily: colors.REGULAR, marginTop: 10 }}>
                   Hello! Thank you so much for using our app. Fluid is an app developed to help students with their school academics. We provide a variety of features that allow students to track their grades, contact their teachers,  gain personal analytics about their study habits, along with many other features
                    {"\n"} {"\n"}
                    We are always looking to improve and create a seamless experience for our users which is why we have researched various ways to implement HAC into an all in one portal that provide extra features. 
                    {"\n"} {"\n"}
                </Text>
                <Text style={{ fontSize: 18, fontFamily: colors.BOLD, color:'white' }}>Who are we? {"\n"}</Text>
                <Text style={{ color: '#fff',
                opacity:.7,
                fontFamily: colors.REGULAR, marginTop: 10 }}>
                    Fluid is an app made for students by a student. Ronak Vusirikala along with a team of developers worked together to create this app. As a student himself, Ronak Vusirikala has had a first hand experience when understanding the issues that students deal with and converting the HAC UI into something more pleasurable to students.
                    {"\n"}{"\n"}
                    Ronak Vusirikala is an entrepreneur looking to expand his experience in various industries and created Fluid to help foster his passion for UI/UX design as well use his entrepreneurship skills to tackle issues he faces as a student.
                </Text>

                </ScrollView>

            </View>
            </View>
            {/* </ScrollView> */}
        </ImageBackground>

    )
}

export default About

const styles = StyleSheet.create({})