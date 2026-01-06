import {
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import {images} from '../../../../Constants/images';
import Toptext from '../../../../Component/Toptext';
import {colors} from '../../../../Constants/colors';
import Button from '../../../../Component/Button';
import {checkliststyle} from '../../CheckList/styles';
import Icon from 'react-native-vector-icons/AntDesign';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import { AllPost } from '../../../../Component/API/Fetch_Api';
import { useSelector } from 'react-redux';
const MockAsignment2 = ({navigation,route}) => {
  const {item} =route.params

console.log('item',item)
  const user =useSelector(state =>state.user.user)

const [assignmentData, setAssignmentData] = useState([]);
const [nextAssignmentNumber, setNextAssignmentNumber] = useState(1);

const [assignmentData2, setAssignmentData2] = useState([]);
const [nextAssignmentNumber2, setNextAssignmentNumber2] = useState(1);

const handleInputDataChange = (text, index) => {
  const updatedAssignmentData = [...assignmentData];
  updatedAssignmentData[index] = {
    ...updatedAssignmentData[index],
    assignment: text,
  };
  setAssignmentData(updatedAssignmentData);
};

const handleMockAssignmentChange = (text, index) => {
  const updatedAssignmentData = [...assignmentData];
  updatedAssignmentData[index] = {
    ...updatedAssignmentData[index],
    grade: text,
  };
  setAssignmentData(updatedAssignmentData);
};

const addAssignment = () => {
  const newAssignment = {
    assignment: '',
    grade: '',
  };
  setAssignmentData((prevData) => [...prevData, newAssignment]);
  setNextAssignmentNumber(nextAssignmentNumber + 1);
};

const handleInputDataChange2 = (text, index) => {
  const updatedAssignmentData2 = [...assignmentData2];
  updatedAssignmentData2[index] = {
    ...updatedAssignmentData2[index],
    assignment: text,
  };
  setAssignmentData2(updatedAssignmentData2);
};

const handleMockAssignmentChange2 = (text, index) => {
  const updatedAssignmentData2 = [...assignmentData2];
  updatedAssignmentData2[index] = {
    ...updatedAssignmentData2[index],
    grade: text,
  };
  setAssignmentData2(updatedAssignmentData2);
};

const addAssignment2 = () => {
  const newAssignment2 = {
    assignment: '',
    grade: '',
  };
  setAssignmentData2((prevData) => [...prevData, newAssignment2]);
  setNextAssignmentNumber2(nextAssignmentNumber2 + 1);
};


console.log('assignmentData',assignmentData)
console.log('assignmentData2',assignmentData2)


const DataPush = async () => {

  const formdata = new FormData();

  assignmentData.forEach((item, index) => {
    formdata.append(`weighted[${index}][assignment]`, item.assignment);
    formdata.append(`weighted[${index}][grade]`, item.grade.toString());
  });
  assignmentData2.forEach((item, index) => {
    formdata.append(`unweighted[${index}][assignment]`, item.assignment);
    formdata.append(`unweighted[${index}][grade]`, item.grade.toString());
  });
    formdata.append('subject_name', item),
    formdata.append('user_id', user.id),
  AllPost({url: 'addMock'},formdata)
    .then(res => {
    console.log('response of addMock',JSON.stringify(res))
    navigation.goBack('')
    })
    .catch(err => {
      console.log('api error', err);
    });

     
    };


  return (
    <ImageBackground source={images.appBg} style={{flex: 1}}>
      <Toptext title={'Mock Assignment'} a={true} navigation={navigation} />
      <ScrollView>
      <View>
      <View style={styles.pView}>
      <View
        style={{
          backgroundColor: 'rgba(255,255,255,0.08)',
          borderRadius: 8,
          width: '100%',
        }}
      >
        <View style={{ paddingHorizontal: 12, paddingTop: 14 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontFamily: colors.BOLD,
                color: '#fff',
              }}
            >
              Weighted Assignments
            </Text>
          </View>
          {assignmentData.map((item, index) => (
            <View style={styles.asignmentView} key={index}>
              <View style={styles.field}>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: colors.REGULAR,
                    color: '#cbd5e1',
                    paddingLeft: 2,
                  }}
                >
                  Assignment #{item.assignmentNumber}
                </Text>
                <TextInput
                  style={{ color: '#fff', fontSize: 14, width: 170 }}
                  placeholder=''
                  onChangeText={(text) => handleInputDataChange(text, index)}
                />
              </View>
              <TextInput
                placeholder="00"
                placeholderTextColor={'grey'}
                keyboardType="numeric"
                style={{
                  height: 40,
                  width: 50,
                  borderRadius: 5,
                  color: '#fff',
                  borderWidth: 0.3,
                  borderColor: 'grey',
                  top: 4,
                  textAlign: 'center',
                  backgroundColor: 'rgba(255,255,255,0.07)',
                }}
                onChangeText={(text) => handleMockAssignmentChange(text, index)}
              />
            </View>
          ))}
        </View>

        <View style={{ paddingBottom: 10,marginTop:20 }}>
          <TouchableOpacity
            onPress={addAssignment}
            style={{
              height: 30,
              width: '60%',
              borderRadius: 4,
              borderWidth: 0.3,
              borderColor: '#fff',
              alignSelf: 'center',
              backgroundColor: 'rgba(255,255,255,0.07)',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
            }}
          >
            <Icon name={'plus'} color={'#fff'} size={16} />
            <Text
              style={{
                paddingLeft: 10,
                color: '#fff',
                fontFamily: colors.REGULAR,
                fontSize: 12,
              }}
            >
              Add mock assignment
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>

    <View style={styles.pView}>
      <View
        style={{
          backgroundColor: 'rgba(255,255,255,0.08)',
          borderRadius: 8,
          width: '100%',
        }}
      >
        <View style={{ paddingHorizontal: 12, paddingTop: 14 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 16,
                fontFamily: colors.BOLD,
                color: '#fff',
              }}
            >
              Unweighted Assignments
            </Text>
          </View>
          {assignmentData2.map((item, index) => (
            <View style={styles.asignmentView} key={index}>
              <View style={styles.field}>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: colors.REGULAR,
                    color: '#cbd5e1',
                    paddingLeft: 2,
                  }}
                >
                  Assignment #{item.setNextAssignmentNumber2}
                </Text>
                <TextInput
                  style={{ color: '#fff', fontSize: 14, width: 170 }}
                  placeholder=''
                  onChangeText={(text) => handleInputDataChange2(text, index)}
                />
              </View>
              <TextInput
                placeholder="00"
                placeholderTextColor={'grey'}
                keyboardType="numeric"
                style={{
                  height: 40,
                  width: 50,
                  borderRadius: 5,
                  color: '#fff',
                  borderWidth: 0.3,
                  borderColor: 'grey',
                  top: 4,
                  textAlign: 'center',
                  backgroundColor: 'rgba(255,255,255,0.07)',
                }}
                onChangeText={(text) => handleMockAssignmentChange2(text, index)}
              />
            </View>
          ))}
        </View>

        <View style={{ paddingBottom: 10,marginTop:20 }}>
          <TouchableOpacity
            onPress={addAssignment2}
            style={{
              height: 30,
              width: '60%',
              borderRadius: 4,
              borderWidth: 0.3,
              borderColor: '#fff',
              alignSelf: 'center',
              backgroundColor: 'rgba(255,255,255,0.07)',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
            }}
          >
            <Icon name={'plus'} color={'#fff'} size={16} />
            <Text
              style={{
                paddingLeft: 10,
                color: '#fff',
                fontFamily: colors.REGULAR,
                fontSize: 12,
              }}
            >
              Add mock assignment
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
      <View style={styles.pView}>
     
        <Button
          title={'Done'}
          onPress={() => DataPush()}
          style={{marginTop: '20%'}}
        />
      </View>
      </View>
      </ScrollView>
    </ImageBackground>
  );
};

export default MockAsignment2;

const styles = StyleSheet.create({
  field: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
    // justifyContent: 'flex-end',
    width: '80%',
    flexDirection:'row',
    alignItems:'center'
  },
  pView: {margin: 10, marginHorizontal: 16},
  asignmentView: {
    flexDirection: 'row',
    marginVertical: 24,
    marginTop: 10,

    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
