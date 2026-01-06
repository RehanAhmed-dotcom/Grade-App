import {
  StyleSheet,
  Text,
  View,
  Modal,
  Image,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {colors} from '../Constants/colors';
import {images} from '../Constants/images';

export default function Modal_predictor({loader, item, close}) {
  // console.log('modal item', item);
  const [checked, setChecked] = useState(false);

  return (
    <Modal transparent={true} animationType={'none'} visible={loader}>
      <TouchableOpacity onPress={() => close()} style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <Text style={styles.edit}>Edit Grade</Text>
          <View
            style={{
              flexDirection: 'row',
              width: wp(58),
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 15,
            }}>
            <View>
              {checked ? (
                <TouchableOpacity onPress={() => setChecked(!checked)}>
                  <Image
                    style={{width: 20, height: 20}}
                    source={images.check}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity onPress={() => setChecked(!checked)}>
                  <Image
                    style={{width: 20, height: 20}}
                    source={images.uncheck}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.disable}>Disable From Calculations</Text>
          </View>

          <View style={{flexDirection:'row',justifyContent:'space-between',width:wp(75),marginTop:20}}>
            <View style={styles.inputview}>
              <Text style={styles.points}>Points:</Text>
              <TextInput
                style={{
                  color: '#fff',
                  fontSize: 12,
                  fontFamily: colors.REGULAR,
                  height:40,
                  width: 90,
                }}
                placeholder=""
              />
            </View>
            <View style={styles.inputview}>
              <Text style={styles.points}>Total:</Text>
              <TextInput
                style={{
                    color: '#fff',
                  fontSize: 12,
                  fontFamily: colors.REGULAR,
                  height: 40,
                  width: 90,
                }}
                placeholder=""
              />
            </View>
          </View>


<TouchableOpacity 
onPress={()=>close()}
style={styles.button}>
<Text style={styles.done}>Done</Text>
</TouchableOpacity>

        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(4, 4, 4,0.7)',
  },
  activityIndicatorWrapper: {
    backgroundColor: '#202539',
    minHeight: hp(27),
    width: wp(90),
    borderRadius: 20,
    display: 'flex',
    alignItems: 'center',
    borderColor: '#4F4F6C',
    borderWidth: 5,
    // justifyContent: 'space-around',
  },
  boxmain: {
    backgroundColor: 'rgba(91, 99, 178, 1)',
    height: hp(10),
    width: wp(90),
    borderRadius: 16,
    position: 'absolute',
    borderColor: 'rgba(21, 38, 97, 1)',
    borderWidth: 1,
    justifyContent: 'center',
  },
  edit: {fontFamily: colors.BOLD, color: '#fff', fontSize: 16, marginTop: 20},
  done: {fontFamily: colors.BOLD, color: '#fff', fontSize: 14,},
  disable: {fontFamily: colors.REGULAR, color: '#fff', fontSize: 16},
  points: {
    fontFamily: colors.REGULAR,
    color: '#fff',
    fontSize: 10,
    marginLeft: 4,
  },
  inputview: {
    width: wp(35),
    height: hp(5),
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  button:{
    width: wp(30),
    height: hp(4),
    backgroundColor: '#4F77E4',
    borderRadius: 8,
    alignItems:'center',
    justifyContent:'center',
    marginTop:20

  }
});
