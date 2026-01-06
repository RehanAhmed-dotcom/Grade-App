import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {colors} from '../../../../Constants/colors';
import {Colors} from 'react-native/Libraries/NewAppScreen';
import Header from '../../../../Component/Header';
import {images} from '../../../../Constants/images';

export default function Assignments({mobileapp}) {
  // const [Get_Data, setGet_Data] = useState('');
  const [pastAssignments, setPastAssignments] = useState([]);
  const [upcomingAssignments, setUpcomingAssignments] = useState([]);
  // console.log('upcomingAssignments:::::::::::::',upcomingAssignments)

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const username = '218387';
    const id = 'Orbit2005!';
    try {
      const response = await fetch(
        `https://friscoisdhacapi.vercel.app/api/currentclasses?username=${username}&password=${id}`,
      );
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      // Now you can use the fetched data
      FetchingData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const colorss = ['#38bdf8', '#4ade80'];
  const img = [images.rDoc, images.r2Doc];

  const FetchingData = assgnmt => {
    const currentDate = new Date();

    assgnmt?.currentClasses?.forEach(item => {
      item?.assignments.forEach(assignment => {
        const Due = assignment.dateDue;
        const dateParts = Due.split('/');
        const converted = `${dateParts[2]}-${dateParts[0]}-${dateParts[1]}`;
        const convertedDate = new Date(converted);

        if (convertedDate > currentDate) {
          const timeDifference =
            convertedDate.getTime() - currentDate.getTime();
          const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24)); // Calculate days left
          setUpcomingAssignments(prevUpcoming => [
            ...prevUpcoming,
            {...assignment, daysLeft},
          ]);
        }
      });
    });
  };

  // console.log('pastAssignments:::::::',upcomingAssignments)

  const renderItem = ({item, index}) => {
    return (
      <View
        style={[
          styles.card,
          {
            height: 65,
            backgroundColor: 'rgba(255,255,255,0.07)',
            width: wp(93),
            marginVertical: 5,
            alignSelf: 'center',
            flexDirection: 'row',
            alignItems: 'center',
          },
        ]}>
        <View
          style={{flexDirection: 'row', alignItems: 'center', width: wp(70)}}>
          {!mobileapp ? (
            <Header
              icon2={img[index % img.length]}
              cardstyle={{borderRadius: 0}}
              style={{
                height: 45,
                // tintColor:index == 0 ? 'red':'green',
                width: 45,
                resizeMode: 'contain',
              }}
            />
          ) : null}
          <View style={{left: !mobileapp ? 0 : 15}}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Text
                style={{
                  color: 'white',
                  fontSize: 14,
                  fontFamily: colors.BOLD,
                }}>
                {item.name.length > 20
                  ? item.name.substring(0, 17) + '...'
                  : item.name}
              </Text>
              <Text
                style={{
                  // left:5,
                  fontSize: 10,
                  color: '#cbd5e1',
                  top: 1,
                  fontFamily: colors.REGULAR,
                  marginLeft: 4,
                }}>
                {item?.dateDue}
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
              {item?.category}
            </Text>
          </View>
        </View>
        <View style={{}}>
          <View style={styles.dayBox} />
          <View style={{position: 'absolute', top: 6, left: 7}}>
            <Text
              style={{
                color: colorss[index % colorss.length],
                fontSize: 11,
                fontFamily: colors.REGULAR,
              }}>
              {index == 0
                ? item.daysLeft + ' Days left'
                : item.daysLeft + ' Days left'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{maxHeight: hp(39)}}>
      <FlatList
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={false}
        data={upcomingAssignments}
        renderItem={renderItem}
        ListEmptyComponent={() => (
          <View style={{alignItems: 'center', marginLeft: 50}}>
            <Text
              style={{
                fontSize: 12,
                color: '#D5393C',
                fontFamily: Colors.MEDIUM,
                marginTop: 8,
              }}>
              No upcommming assignmnets
            </Text>
          </View>
        )}
      />
    </View>
  );
}

{
  /* <View style={{marginHorizontal:10}}> 
<Text style={styles.names}>{item.name}</Text>
<Text style={styles.categ}>{item.category}</Text>
<Text style={styles.dudate}>{item.dateDue}</Text>
</View> */
}

const styles = StyleSheet.create({
  //   card: {
  //     width:wp(90),
  //     height:hp(10),
  //     borderWidth: .5,
  //     borderColor: 'grey',
  //     borderRadius: 10,
  //     justifyContent: 'center',
  //     backgroundColor:'rgba(255,255,255,0.06)',
  //     margin:5
  // },
  names: {
    fontSize: 15,
    fontFamily: colors.BOLD,
    color: 'white',
  },
  categ: {
    fontSize: 12,
    fontFamily: colors.MEDIUM,
    color: 'white',
    margin: 3,
  },
  dudate: {
    fontSize: 12,
    fontFamily: colors.REGULAR,
    color: '#A5A5A5',
  },
  card: {
    height: 60,
    // marginTop: 10,
    borderWidth: 0.6,
    borderColor: 'rgba(255,255,255,0.1)',
    // margin: 4,
    // backgroundColor: colors.tabbarcolor,
    borderRadius: 10,
    justifyContent: 'center',
  },
  dayBox: {
    height: 30,
    width: 70,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#38bdf8',
    opacity: 0.07,
  },
  card2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
