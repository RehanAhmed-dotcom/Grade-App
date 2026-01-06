import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React,{useState} from 'react';
import {images} from '../../../Constants/images';
import {colors} from '../../../Constants/colors';
import {useDispatch, useSelector} from 'react-redux';
import Toptext from '../../../Component/Toptext';
import Entypo from 'react-native-vector-icons/Entypo';
import Button from '../../../Component/Button';
import { setUser } from '../../../Redux_toolkit/User_Slice';
import { addData } from '../../../Redux_toolkit/DataSlice';
import ImagePicker from 'react-native-image-crop-picker';

const ChangeAvatar = ({navigation}) => {
  const userData = useSelector(state => state.data.data);
  const dispatch =useDispatch()

  const [selectedItem, setSelectedItem] = useState('');
  console.log('selectedItem',selectedItem)
  const [image, setImage] = useState('');
  const [imageItem, setImageItem] = useState('');

  const handlePress = item => {
    setSelectedItem(item.id);
    setImageItem(item.avtar)
  };

 const selectImg =()=>{
  ImagePicker.openPicker({
    width: 300,
    height: 400,
    cropping: true
  }).then(image => {
    setImage(image.path);
  });
 } 

 const Selected_data ={
  Img_icon:{
    image:image,
    avatar:imageItem
  }
 }

  const avatar = [
    {
      id: '1',
      avtar: require('../../../Assets/coco.png'),
    },
    {
      id: '2',
      avtar: require('../../../Assets/dog.png'),
    },
    {
      id: '3',
      avtar: require('../../../Assets/chicken.png'),
    },
    {
      id: '4',
      avtar: require('../../../Assets/fly.png'),
    },
    {
      id: '5',
      avtar: require('../../../Assets/fox.png'),
    },
    {
      id: '6',
      avtar: require('../../../Assets/bird.png'),
    },
    {
      id: '7',
      avtar: require('../../../Assets/panda.png'),
    },
    {
      id: '8',
      avtar: require('../../../Assets/ant.png'),
    },
    {
      id: '9',
      avtar: require('../../../Assets/slow.png'),
    },
  ];

  const renderItem = ({item, index}) => {
    return (
      <View style={{flex: 1}}>

        <View>
        <TouchableOpacity
         onPress={() => handlePress(item)}
          style={{alignItems: 'center', justifyContent: 'center'}}>
          <Image
            style={{width: 100, height: 100, margin: 8}}
            source={item.avtar}
            resizeMode="contain"
          />
         {selectedItem === item.id ?<View style={styles.hideView}>
            <Entypo name="check" size={30} style={{color: 'white'}} />
          </View>:null}
        </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Toptext title={'Change Avatar'} navigation={navigation} a={true} />

      <View style={{justifyContent: 'center', alignItems: 'center'}}>
        <Image source={userData?.Img_icon.image?{uri:userData?.Img_icon.image}:userData?.Img_icon.avatar?userData?.Img_icon.avatar:images.User}
        style={{height: 100, width: 100,borderRadius:50}} />
        
        <TouchableOpacity
          onPress={()=>selectImg()}
          style={{
            position: 'absolute',
            backgroundColor: '#484A4B',
            width: 30,
            height: 30,
            borderRadius: 15,
            alignItems: 'center',
            justifyContent: 'center',
            left: '57%',
            top: '60%',
          }}>
          <Entypo name="camera" size={16} style={{color: 'white'}} />
        </TouchableOpacity>
      </View>

      <View style={{marginTop: 50}}>
        <FlatList numColumns={3} data={avatar} renderItem={renderItem} />
      </View>

      <Button
        title={'Done'}
        style={{backgroundColor: '#4F77E4', marginTop: 80}}
        onPress={()=>{dispatch(addData(Selected_data)),navigation.navigate('Editprofile')}}
      />
    </View>
  );
};

export default ChangeAvatar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030016',
  },
  hideView: {
    width: 105,
    height: 100,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
