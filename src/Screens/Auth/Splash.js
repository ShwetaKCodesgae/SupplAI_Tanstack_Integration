import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import AppStyles from '../../Config/AppStyles';
import Images from '../../Config/Images';
import { useSelector } from 'react-redux';
import { useHomeActions } from '../../Redux/Hooks';

const Splash = ({ navigation }) => {
  const Auth = useSelector(state => state?.Auth);
  const Home = useSelector(state => state?.Home);

  const { timerStatusData } = useHomeActions();
  useEffect(() => {
    if (Auth?.initialtoken != undefined) {
      timerStatusData(Auth?.initialtoken);
    }
  }, []);

  useEffect(() => {
    console.log(Home?.timerStatusData, 'timerStatusDatatimerStatusData');
  }, [Home?.isTimerStatus]);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace(Auth?.isUserloggedIn === true ? 'Dashboard' : 'Login');
    }, 2000);

    // Cleanup to avoid memory leaks
    return () => clearTimeout(timer);
  }, [Auth?.isUserloggedIn, navigation]);

  return (
    <View style={AppStyles.flex1}>
      <Image
        source={Images.SPLASH}
        style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
      />
    </View>
  );
};

export default Splash;
