import { StyleSheet, Text, View, ImageBackground, ScrollView, Linking } from 'react-native'
import React from 'react'
import { images } from '../../../../../Constants/images'
import Toptext from '../../../../../Component/Toptext'
import { colors } from '../../../../../Constants/colors'

const Privacy = ({navigation}) => {
    return (
        <ImageBackground source={require("../../../../../Assets/moreImg.png")} style={{ flex: 1 }}>
            <Toptext a={true} title={"Privacy policy"} navigation={navigation}/>
            <ScrollView 
           
            showsVerticalScrollIndicator={true}
           >
            <View style={{padding:12,paddingHorizontal:16}}>
                <Text style={styles.heading}>Privacy Policy</Text>
                <Text style={styles.text}>Effective Date: September 30th 2023 </Text>
                <Text style={styles.heading}>1. Introduction </Text>
                <Text style={styles.text}>Welcome to Fluid. This Privacy Policy is designed
                 to help you understand how we collect, use, and safeguard your personal 
                 information when you use our App. Your privacy is important to us, and we 
                 are committed to protecting it.</Text>
                <Text style={styles.heading}>2. Information We Collect</Text>
                <Text style={styles.heading}>2.1. User Information</Text>
                {/* flexView */}
                <View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>When you use our App, we may collect personal information, including but not limited to your name, username, and password.</Text>
                </View>
                <Text style={styles.heading}>2.2. Academic Data</Text>
                  {/* flexView */}
                  <View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>The App may collect and store academic information such as grades, GPA, study plans, and timers. This data is used to provide you with educational tools and features. </Text>
                </View>
                <Text style={styles.heading}>2.3. Device Information</Text>
                 {/* flexView */}
                <View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>We may collect device-specific information, including your device's unique identifier, operating system, and browser type, to improve our services and troubleshoot issues.</Text>
                </View>
                <Text style={styles.heading}>3. How We Use Your Information</Text>
                <Text style={styles.text}>We use the information we collect for the following purposes:</Text>
                 {/* flexView */}
                 <View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>To provide and improve the App's features and functionality.</Text>
                </View>
                  {/* flexView */}
                  <View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>To personalize your experience and display relevant content.</Text>
                </View>
                 {/* flexView */}
                 <View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>To analyze usage patterns and trends to enhance the App's performance. </Text>
                </View>
                 {/* flexView */}
                 <View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>To ensure the security and integrity of your account.</Text>
                </View>
                <Text style={styles.heading}>4. Data Security</Text>
                <Text style={styles.text}>We take the security of your data seriously and employ industry-standard measures to protect it from unauthorized access, disclosure, or alteration. However, please be aware that no method of online transmission or storage is completely secure, and we cannot guarantee absolute security.</Text>
                <Text style={styles.heading}>5. Sharing of Information</Text>
                <Text style={styles.text}>We do not sell, rent, or trade your personal information to third parties for marketing purposes. We may share your information with third-party service providers who assist us in operating the App and providing services to you. We will only share information necessary for these purposes and require these providers to safeguard your data.</Text>
                <Text style={styles.heading}>6. Your Choices</Text>
                <Text style={styles.text}>You have the right to:</Text>
{/* flexView */}
<View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>Review and update your personal information in your account settings.</Text>
                </View>
                {/* flexView */}
<View style={styles.flex}>
                <Text style={styles.text}>•</Text>
                <Text style={styles.text}>Delete your account and personal data from our systems. Please note that certain data may be retained for legal or business purposes.</Text>
                </View>
                <Text style={styles.heading}>7. Changes to this Privacy Policy</Text>
                <Text style={styles.text}>We may update this Privacy Policy from time to time to reflect changes in our practices and services. We will notify you of any material changes through the App.
                 Please review the policy periodically to stay informed.</Text>
                 <Text style={styles.heading}>8. Contact Us</Text>
                <Text style={styles.text}>If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at <Text style={{textDecorationLine:'underline'}}onPress={()=>Linking.openURL(`mailto:ronakvus@gmail.com`)}>mailto:ronakvus@gmail.com</Text></Text>
                <Text style={styles.heading}>9. Consent </Text>
                <Text style={styles.text}>By using our App, you consent to the terms of this Privacy Policy.</Text>

                <Text style={{color:'#fff',textAlign:'center',fontFamily:colors.REGULAR,marginTop:50}}>Last Update on 30,9,2023</Text>

            </View>
            </ScrollView>
        </ImageBackground>
    )
}

export default Privacy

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