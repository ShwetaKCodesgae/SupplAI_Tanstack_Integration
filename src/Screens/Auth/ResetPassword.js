import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import WhiteCard from '../../Components/Common/WhiteCard';
import { CONST, COLORS, Matrics, Typography } from '../../Config';
import { useSelector } from 'react-redux';
import { useAuthActions } from '../../Redux/Hooks';
import { Popup } from '../../Helpers';
import ToastMessage from '../../Helpers/ToastMessage';
import { RootView } from '../../Components/Common/RootView';

const ResetPassword = ({ navigation, route }) => {
  const Auth = useSelector(state => state?.Auth);
  const { resetPassword, resetAuth } = useAuthActions();

  const [username, setUsername] = useState(route?.params?.phoneNumber || '');
  const [newPassword, setNewPassword] = useState('');
  const [isResetPasswordLoading, setIsResetPasswordLoading] = useState(false);
  console.log(route?.params?.devOTP, 'devOTPdevOTPdevOTP');
  useEffect(() => {
    getSuccessResetPassword();
  }, [Auth?.isPasswordReset]);

  function getSuccessResetPassword() {
    if (Auth?.isPasswordReset === true && isResetPasswordLoading) {
      setIsResetPasswordLoading(false);
      console.log(Auth?.resetPasswordData, 'resetPasswordData');
      ToastMessage.success(Auth?.message);
      // Reset Auth state before navigating to Login
      // resetAuth();
      navigation.navigate('Login');
    } else if (Auth?.isPasswordReset === false && isResetPasswordLoading) {
      setIsResetPasswordLoading(false);
      console.log(Auth?.message, 'Auth?.message');
      ToastMessage.error(Auth?.message);
    }
  }

  function resetPasswordApiCall() {
    setIsResetPasswordLoading(true);
    let params = {
      phoneNumber: username,
      otpCode: route?.params?.devOTP,
      newPassword: newPassword,
    };
    console.log('resetPasswordApiCall params:', params);
    resetPassword(params);
  }

  const fields = [
    {
      label: CONST.RESET_PASSWORD.USERNAME_LABEL,
      placeholder: CONST.RESET_PASSWORD.USERNAME_PLACEHOLDER,
      value: route?.params?.phoneNumber?.replace('+', ''),
      onChangeText: setUsername,
      keyboardType: 'default',
    },
    {
      label: CONST.RESET_PASSWORD.NEW_PASSWORD_LABEL,
      placeholder: CONST.RESET_PASSWORD.NEW_PASSWORD_PLACEHOLDER,
      value: newPassword,
      onChangeText: setNewPassword,
      secureTextEntry: false,
      keyboardType: 'default',
    },
  ];

  const handleResetPassword = () => {
    if (newPassword.trim().length < 6) {
      ToastMessage.error('Password must be at least 6 characters');
    } else {
      resetPasswordApiCall();
    }
  };

  return (
    <RootView loading={isResetPasswordLoading}>
      <View style={styles.container}>
        <WhiteCard
          title={CONST.RESET_PASSWORD.TITLE}
          subtitle={CONST.RESET_PASSWORD.SUBTITLE}
          fields={fields}
          buttonText={CONST.RESET_PASSWORD.BUTTON}
          onButtonPress={handleResetPassword}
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
    backgroundColor: COLORS.BACKGROUND,
  },
  mainViewStyle: {
    width: '82%',
    alignSelf: 'center',
    paddingHorizontal: Matrics.ms(30),
  },
});

export default ResetPassword;
