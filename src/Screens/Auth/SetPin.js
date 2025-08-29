import React, { useEffect, useState } from 'react';
import WhiteCard from '../../Components/Common/WhiteCard';
import { Alert, StyleSheet, View } from 'react-native';
import { CONST, Matrics } from '../../Config';
import { useSelector } from 'react-redux';
import { useAuthActions } from '../../Redux/Hooks';
import { Popup } from '../../Helpers';
import ToastMessage from '../../Helpers/ToastMessage';
import { RootView } from '../../Components/Common/RootView';

const SetPin = ({ navigation }) => {
  const Auth = useSelector(state => state?.Auth);
  const { setPIN } = useAuthActions();
  const [pin, setPin] = useState('');
  const [password, setPassword] = useState('');
  const [isSetPINLoading, setIsSetPINLoading] = useState(false);

  useEffect(() => {
    getSuccessSetPIN();
  }, [Auth?.isPINSent]);

  function getSuccessSetPIN() {
    if (Auth?.isPINSent === true && isSetPINLoading) {
      global.accessToken = Auth?.initialtoken;
      setIsSetPINLoading(false);
      navigation.replace('Login');
      ToastMessage.success(Auth?.message);
    } else if (Auth?.isPINSent === false && isSetPINLoading) {
      setIsSetPINLoading(false);
      ToastMessage.error(Auth?.message);
    }
  }

  function setPINApiCall() {
    setIsSetPINLoading(true);
    let params = {
      driverId: Auth?.registerUserData?.data?.driverId,
      pin: pin,
      password: password,
    };
    console.log(params, 'setPINApiCallparams');
    setPIN(params);
  }
  function onButtonPress() {
    if (pin.trim().length == 0) {
      ToastMessage.error('Please enter PIN.');
    } else if (password.trim().length === 0) {
      ToastMessage.error('Password is required');
    }
    setPINApiCall();
  }
  const fields = [
    {
      label: CONST.SETPIN.LABEL,
      placeholder: '1234',
      secureTextEntry: false,
      keyboardType: 'numeric',
      value: pin,
      onChangeText: setPin,
    },
    {
      label: CONST.LOGIN.PASSWORD_LABEL,
      placeholder: CONST.LOGIN.PASSWORD_PLACEHOLDER,
      value: password,
      onChangeText: setPassword,
      secureTextEntry: false,
    },
  ];

  return (
    <RootView loading={isSetPINLoading}>
      <View style={styles.container}>
        <WhiteCard
          title={CONST.SETPIN.TITLE}
          subtitle={CONST.SETPIN.SUBTITLE}
          fields={fields}
          buttonText={CONST.SETPIN.BUTTON}
          onButtonPress={onButtonPress}
          mainViewStyle={styles.mainViewStyle}
          navigation={navigation}
        />
      </View>
    </RootView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  mainViewStyle: {
    width: '82%',
    alignSelf: 'center',
    paddingHorizontal: Matrics.ms(30),
  },
});
export default SetPin;
