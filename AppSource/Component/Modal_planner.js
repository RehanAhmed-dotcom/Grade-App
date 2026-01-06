import {
  StyleSheet,
  Text,
  View,
  Modal,
  Image,
  TouchableOpacity,
} from 'react-native';
import React, {Children} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {colors} from '../Constants/colors';
import {images} from '../Constants/images';

export default function Modal_planner({loader, item, close}) {
  console.log('modal item', item);
  return (
    <Modal transparent={true} animationType={'none'} visible={loader}>
      <TouchableOpacity onPress={() => close()} style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <Text
            style={{
              color: 'white',
              fontFamily: colors.REGULAR,
              fontSize: 12,
              marginTop: 90,
              alignSelf: 'flex-start',
              marginHorizontal: 12,
              paddingBottom: 20,
              letterSpacing: 0.8,
            }}>
            {item.description}
          </Text>
        </View>
        <View style={styles.boxmain}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: 15,
            }}>
            <Image
              style={{width: 20, height: 20}}
              source={images.list}
              resizeMode="contain"
            />
            <View style={{left: 15}}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Text
                  style={{
                    color: 'white',
                    fontSize: 12,
                    fontFamily: colors.BOLD,
                  }}>
                  {item?.heading + ' .'}
                </Text>
                <Text
                  style={{
                    // left:5,
                    fontSize: 10,
                    color: '#cbd5e1',
                    top: 1,
                    fontFamily: colors.REGULAR,
                    marginLeft: 10,
                  }}>
                  {item?.date}
                </Text>
              </View>
              <Text
                style={{
                  color: 'white',
                  fontFamily: colors.REGULAR,
                  fontSize: 12,
                  marginTop: 3,
                  width: 220,
                }}>
                {item.description.length > 50
                  ? item.description.substring(0, 80) + '...'
                  : item.description}
              </Text>
            </View>
          </View>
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
    backgroundColor: '#4F4F6C',
    minHeight: hp(18),
    width: wp(90),
    borderRadius: 20,
    display: 'flex',
    alignItems: 'center',
    borderColor: 'rgba(21, 38, 97, 1)',
    borderWidth: 1,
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
});
