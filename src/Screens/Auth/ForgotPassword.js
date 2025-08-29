import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import WhiteCard from '../../Components/Common/WhiteCard';
import { CONST, COLORS, Matrics, Typography } from '../../Config';
import { useSelector } from 'react-redux';
import { useAuthActions } from '../../Redux/Hooks';
import { Popup } from '../../Helpers';
import ToastMessage from '../../Helpers/ToastMessage';

const ForgotPassword = ({ navigation, route }) => {
  const Auth = useSelector(state => state?.Auth);
  const { forgotPassword } = useAuthActions();

  const [form, setForm] = useState({
    mobile: '',
    email: '',
    // countryCode: '',
  });
  const [activeTab, setActiveTab] = useState('phone');

  const [isForgotPasswordLoading, setIsForgotPasswordLoading] = useState(false);

  useEffect(() => {
    getSuccessForgotPassword();
  }, [Auth?.isForgotPassword]);

  function getSuccessForgotPassword() {
    if (Auth?.isForgotPassword === true && isForgotPasswordLoading) {
      setIsForgotPasswordLoading(false);
      console.log('forgotPasswordData', Auth?.forgotPasswordData?.data?.devOTP);
      ToastMessage.success(
        Auth?.message +
          ' Your OTP is ' +
          Auth?.forgotPasswordData?.data?.devOTP,
      );

      navigation.navigate('Verification', {
        screen: 'ForgotPassword',
        phoneNumber: Auth?.forgotPasswordData?.data?.phoneNumber ?? '',
        devOTP: Auth?.forgotPasswordData?.data?.devOTP ?? '',
      });
    } else if (Auth?.isForgotPassword === false && isForgotPasswordLoading) {
      setIsForgotPasswordLoading(false);
      ToastMessage.error(Auth?.message);
    }
  }

  function forgotPasswordApiCall() {
    setIsForgotPasswordLoading(true);
    let params =
      activeTab === 'phone'
        ? { phone: '+' + form?.mobile }
        : { email: form?.email };
    console.log('forgotPasswordApiCall params:', params);
    forgotPassword(params);
  }
  const handleChange = field => value => {
    setForm(prev => ({ ...prev, [field]: value }));
  };
  const fields =
    activeTab === 'phone'
      ? [
          {
            label: CONST.REGISTER.MOBILE_LABEL,
            placeholder: CONST.REGISTER.MOBILE_PLACEHOLDER,
            keyboardType: 'phone-pad',
            onChangeText: handleChange('mobile'),
            value: form.mobile,
            isPhoneField: true,
          },
        ]
      : [
          {
            label: CONST.REGISTER.EMAIL_LABEL,
            placeholder: CONST.REGISTER.EMAIL_PLACEHOLDER,
            keyboardType: 'email-address',
            value: form?.email,
            onChangeText: handleChange('email'),
          },
        ];

  const handleForgotPassword = () => {
    if (activeTab === 'phone' && !form?.mobile) {
      ToastMessage.error('Mobile number is required');
    } else if (activeTab === 'email' && !form?.email) {
      ToastMessage.error('Email is required');
    } else {
      forgotPasswordApiCall();
    }
  };

  return (
    <View style={styles.container}>
      <WhiteCard
        title={CONST.FORGOT_PASSWORD.TITLE}
        subtitle={CONST.FORGOT_PASSWORD.SUBTITLE}
        fields={fields}
        buttonText={CONST.FORGOT_PASSWORD.BUTTON}
        onButtonPress={handleForgotPassword}
        mainViewStyle={styles.mainViewStyle}
        navigation={navigation}
        tabs={[
          { key: 'phone', label: CONST.FORGOT_PASSWORD.TAB_MOBILE },
          { key: 'email', label: CONST.FORGOT_PASSWORD.TAB_EMAIL },
        ]}
        showTabs={true}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </View>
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

export default ForgotPassword;
