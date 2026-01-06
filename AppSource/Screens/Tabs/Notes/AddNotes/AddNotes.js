import {
    Dimensions,
    Image,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    KeyboardAvoidingView,
    SafeAreaView,
  } from 'react-native';
  import React, {useState, useRef, useEffect} from 'react';
  import {images} from '../../../../Constants/images';
  import Toptext from '../../../../Component/Toptext';
  import {colors} from '../../../../Constants/colors';
  import Card from '../../../../Component/Card';
  import {heightPercentageToDP} from 'react-native-responsive-screen';
  import {useSelector} from 'react-redux';
  import {AllPost} from '../../../../Component/API/Fetch_Api';
  import {actions, RichEditor, RichToolbar} from 'react-native-pell-rich-editor';
  import ImagePicker from 'react-native-image-crop-picker';
  import ImgToBase64 from 'react-native-image-base64';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

  
  const handleHead = ({tintColor}) => <Text style={{color: tintColor}}>H1</Text>;
  
  const AddNotes = ({navigation, route}) => {
    const user = useSelector(state => state.user.user);
  
    const [description, setDescription] = useState('');
    const [heading, setHeading] = useState('');
    const [edit, setEdit] = useState('');
    const [AddImage, setAddImage] = useState('')
    // console.log('description',description)
  
    const textInputRef = useRef(null);
  
    const focusOnTextInput = () => {
      if (textInputRef.current) {
        textInputRef.current.focus();
      }
    };
  
    const EventPush = async () => {
      const formdata = new FormData();
  
      formdata.append('description', description),
        formdata.append('heading', heading),
        formdata.append('user_id', user.id),
        AllPost({url: 'addNote'}, formdata)
          .then(res => {
            console.log('response of edit notes api', res);
            navigation.goBack();
          })
          .catch(err => {
            console.log('api error', err);
          });
    };
  
    const richText = useRef();
  
   const OpenGallery =()=>{
      ImagePicker.openPicker({
          width: 300,
          height: 400,
          cropping: true
        }).then(image => {
          console.log(image);
          OnpressAddimg(image)
        });
   }
  
   const OnpressAddimg =(image)=>{
      ImgToBase64.getBase64String(image.path)
      .then(base64String =>{
          const str =`data:${image.mime};base64,${base64String}`;
          console.log('str',str)
          richText.current?.insertImage(str)
      }).catch(err =>{
          console.log('base64String',err)
      })
   }

   const setImageSize = () => {
    const customCss = `
      img {
        width: 200px; / Set your desired width /
        height: auto;  / Set your desired height or use 'auto' for aspect ratio preservation /
      }
    `;
    richText.current.setContentHTMLWithCss(customCss);
  };
  const [height, setHeight] = useState(400);
    return (
      <View  style={{flex: 1,backgroundColor:colors.PrimaryColor}}>
      <View
        style={{
          height: 50,
          backgroundColor: 'rgba(255,255,255,0.05)',
          margin: 4,
          paddingBottom: 10,
          marginHorizontal: 6,
          borderRadius: 40,
          
        }}>
        <Toptext
          title={'Add Note'}
          newNote={true}
          a={true}
          navigation={navigation}
          b={'0'}
        />
      </View>
    
   

<Card  
radstyle={{
height: Dimensions.get("screen").height,

}}
opacityStyle={{
  // alignItems: 'center',
  // justifyContent: 'center',
  // opacity:0,
  backgroundColor: 'rgba(255,255,255,0.5)',

}}
style={{ marginTop: 10 }}

>


<View style={{}}>       
 <Text style={[styles.title,{marginVertical:10}]}>{'Heading'}</Text>

<View style={{backgroundColor:colors.PrimaryColor,width:'95%',borderRadius:10,alignSelf:'center'}}>
  <TextInput
  style={styles.TEXTINPUT}
  placeholder='Enter heading'
  placeholderTextColor={colors.placeholderColor}
  value={heading}
  onChangeText={(txt)=> setHeading(txt)}/>
</View>
</View>

      <SafeAreaView style={{width:wp(100),height:hp(79.5)}}>
        <ScrollView >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{}}>
       
            <RichEditor
            containerStyle={{ minHeight: height }}
              ref={richText}
              onChange={descriptionText => {
                setDescription(descriptionText)
              }}
              editorStyle={{
                backgroundColor:'transparent',
                color:'white',
                placeholderColor:colors.placeholderColor,
                
              }}
              initialContentHTML={description}
              placeholder='Enter text here...'
              onHeightChange={(e) => {
                  console.log("change height");
                  console.log(e);
                  setHeight(e);
                  }}
            />
            
          </KeyboardAvoidingView>
        </ScrollView>

        <RichToolbar
       onPressAddImage={()=>OpenGallery()}
        style={{backgroundColor:colors.senderColor,}}
          editor={richText}
          actions={[
            actions.insertImage,
            actions.insertBulletsList,
            actions.checkboxList,
            actions.keyboard,
            actions.setBold,
            actions.setItalic
          ]}
          iconMap={{[actions.heading1]: handleHead}}
        />
      </SafeAreaView>
 
                <View style={{ position: 'absolute',bottom:0,alignSelf:'flex-end',bottom:5}}>
                   
                    <TouchableOpacity 
                    onPress={()=>EventPush()}>

                    <Image source={images.tick} style={{ height: 35, width: 35, marginRight: 10 }} />
                    </TouchableOpacity>
                </View>

                </Card>
            </View> 
    );
  };
  
  export default AddNotes;
  
  const styles = StyleSheet.create({
    TEXTINPUT: {backgroundColor:'transparent',
    color:'white',
    fontFamily:colors.REGULAR,
    fontSize:14,
    paddingLeft:10,
},
    Data: {
      fontSize: 14,
      fontFamily: colors.REGULAR,
      color: colors.white,
    },
    title: {
        fontSize: 16,
        fontFamily: colors.BOLD,
        color: colors.white,
    paddingLeft:14

      },
  });
  