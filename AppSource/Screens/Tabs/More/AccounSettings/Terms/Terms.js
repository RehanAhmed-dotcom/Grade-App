import { StyleSheet, Text, View, ImageBackground, ScrollView } from 'react-native'
import React from 'react'
import { images } from '../../../../../Constants/images'
import Toptext from '../../../../../Component/Toptext'
import { colors } from '../../../../../Constants/colors'
import Button from '../../../../../Component/Button'

const Terms = ({ navigation }) => {
    return (
        <ImageBackground source={require("../../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
             <Toptext a={true} title={"Terms and services"} navigation={navigation} />
             <ScrollView 
            showsVerticalScrollIndicator={true}
            style={{
                scrollbarColor:'red',
                scrollbarWidth: 'thin'
            }}
           >
            <View style={{padding:12,paddingHorizontal:16}}>
                <Text style={styles.heading}>Terms of Service</Text>
                <Text style={styles.text}>Effective Date: September 30th 2023 </Text>
                <Text style={styles.heading}>1. Acceptance of Terms</Text>
                <Text style={styles.text}>By accessing or using Fluid, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use the App.</Text>
                <Text style={styles.heading}>2. Use of the App </Text>
                <Text style={styles.heading}>2.1. Eligibility</Text>
                <Text style={styles.text}>You must be a student from a district that uses HAC in order to use this 
                App. By using the App, you represent and warrant that you meet this eligibility requirement. </Text>

                <Text style={styles.heading}>2.2. Account Registration</Text>
                <Text style={styles.text}>To access certain features of the App, you may be required to register for an account. You agree to provide accurate, current, and complete information during the registration process and to keep your account information updated. You are solely responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.</Text>
                <Text style={styles.heading}>2.3. Prohibited Activities </Text>
                <Text style={styles.text}>You agree not to:</Text>
                <Text style={styles.text}>Use the App for any illegal or unauthorized purpose. Violate any applicable laws, regulations, or third-party rights. Attempt to gain unauthorized access to the App or its related systems. Post or transmit any harmful, defamatory, or otherwise objectionable content.</Text>
                <Text style={styles.heading}>3. Privacy</Text>
                <Text style={styles.text}>Your use of the App is also governed by our Privacy Policy, which can be found on our Privacy Policy page. By using the App, you consent to the collection, use, and sharing of your information as described in the Privacy Policy.</Text>
                
                <Text style={styles.heading}>4. Intellectual</Text>
                <Text style={styles.text}>Property All content, trademarks, logos, and intellectual property within the App are owned or by Fluid. You may not use, copy, reproduce, modify, or distribute any of these materials without our prior written consent.</Text>
                <Text style={styles.heading}>5. Termination</Text>
                <Text style={styles.text}>We reserve the right to terminate or suspend your account and access to the App at our discretion, without notice, for any reason, including if we believe you have violated these Terms of Service.</Text>
                <Text style={styles.heading}>6. Disclaimer of Warranties</Text>
                <Text style={styles.text}>The App is provided "as is" and "as available" without any warranties, express or implied. We do not guarantee the accuracy, completeness, or reliability of the App's content or functionality.</Text>

                <Text style={styles.heading}>7. Limitation of Liability</Text>
                <Text style={styles.text}>In no event shall Fluid or its affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from (a) your use or inability to use the App; (b) any unauthorized access to or use of our servers and/or any personal information stored therein; (c) any errors or omissions in the content; (d) any interruption or cessation of transmission to or from the App; or (e) any bugs, viruses, trojan horses, or the like. </Text>
                 <Text style={styles.heading}>8. Changes to Terms</Text>
                <Text style={styles.text}>We reserve the right to update or modify these Terms of Service at any time without notice. Your continued use of the App after any such changes signifies your acceptance of the new terms. It is your responsibility to review these terms regularly.</Text>
                <Text style={styles.heading}>9. Contact Us </Text>
                <Text style={styles.text}>If you have any questions or concerns about these Terms of Service, please contact us at <Text style={{textDecorationLine:'underline'}}onPress={()=>Linking.openURL(`mailto:ronakvus@gmail.com`)}>mailto:ronakvus@gmail.com</Text></Text>
                <Text style={{color:'#fff',textAlign:'center',fontFamily:colors.REGULAR,marginTop:50}}>Last Update on 30,9,2023</Text>

            </View>
            </ScrollView>
        </ImageBackground>
    )
}

export default Terms

const styles = StyleSheet.create({

    heading:{color:'#fff',
    fontFamily:colors.BOLD,
    margin:3
},
    
    text:{
        color:'#fff',
    fontFamily:colors.REGULAR,
    margin:3,
    letterSpacing:0.5,
    lineHeight:23
},
flex:{flexDirection:'row',marginHorizontal:10}


})