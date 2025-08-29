import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import WhiteCard from '../../Components/Common/WhiteCard';
import { CONST, COLORS, Matrics } from '../../Config';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { RootView } from '../../Components/Common/RootView';
import { useSelector } from 'react-redux';
import { Popup } from '../../Helpers';
import { useAuthActions } from '../../Redux/Hooks';
import ToastMessage from '../../Helpers/ToastMessage';

const Register = ({ navigation }) => {
  const Auth = useSelector(state => state?.Auth);
  const { registerUser, sendOTP } = useAuthActions();
  const [form, setForm] = useState({
    name: '',
    surname: '',
    idNumber: '',
    mobile: '',
    email: '',
    password: '',
    countryCode: '',
  });
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  const [isOTPLoading, setIsOTPLoading] = useState(false);
  const [registerType, setRegisterType] = useState('mobile'); // or 'email'

  const scrollRef = useRef();

  useEffect(() => {
    getSuccessRegisterUser();
  }, [Auth?.isUserRegistered]);

  useEffect(() => {
    getSuccessSendOTP();
  }, [Auth?.isOTPSent]);

  function getSuccessRegisterUser() {
    if (Auth?.isUserRegistered === true && isRegisterLoading) {
      global.accessToken = Auth?.initialtoken;
      setIsRegisterLoading(false);
      sendOTPApiCall();
      ToastMessage.success(Auth?.message);
    } else if (Auth?.isUserRegistered === false && isRegisterLoading) {
      setIsRegisterLoading(false);
      ToastMessage.error(Auth?.message);
    }
  }

  function getSuccessSendOTP() {
    if (Auth?.isOTPSent === true && isOTPLoading) {
      global.accessToken = Auth?.initialtoken;
      setIsOTPLoading(false);
      console.log(Auth?.sendOTPData, ' Auth?.sendOTPData');
      ToastMessage.success(
        Auth?.message + ' Your OTP is ' + Auth?.sendOTPData?.data?.devOTP,
      );
      navigation.navigate('Verification', {
        phoneNumber: form?.countryCode + Auth?.sendOTPData?.data?.phoneNumber,
        devOTP: Auth?.sendOTPData?.data?.devOTP,
        screen: 'Register',
        email: form?.email,
      });
    } else if (Auth?.isOTPSent === false && isOTPLoading) {
      setIsOTPLoading(false);
      ToastMessage.error(Auth?.message);
    }
  }

  function registerUserApiCall() {
    setIsRegisterLoading(true);
    let params = {
      // phone: form?.countryCode + form?.mobile,
      phone: '+' + form?.mobile,
      email: form?.email,
    };
    registerUser(params);
  }

  function sendOTPApiCall() {
    setIsOTPLoading(true);
    let params = {
      phoneNumber: Auth?.registerUserData?.data?.phoneNumber,
    };
    console.log(params, 'sendOTPApiCallPARAMS');
    sendOTP(params);
  }

  const handleChange = field => value => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleCountryCodeChange = text => {
    const cleaned = text.replace(/[^\d]/g, ''); // keep only digits
    setForm(prev => ({
      ...prev,
      countryCode: cleaned.length === 0 ? '+' : `+${cleaned}`,
    }));
  };

  const handleRegister = () => {
    const mobile = form?.mobile?.trim();
    const email = form?.email?.trim();

    if (registerType === 'mobile' && !mobile) {
      ToastMessage.error('Mobile number is required');
    } else if (registerType === 'email' && !email) {
      ToastMessage.error('Email is required');
    } else {
      registerUserApiCall();
    }
  };

  // const fields = [
  //   // {
  //   //   label: CONST.REGISTER.NAME_LABEL,
  //   //   placeholder: CONST.REGISTER.NAME_PLACEHOLDER,
  //   //   onChangeText: handleChange('name'),
  //   // },
  //   // {
  //   //   label: CONST.REGISTER.SURNAME_LABEL,
  //   //   placeholder: CONST.REGISTER.SURNAME_PLACEHOLDER,
  //   //   onChangeText: handleChange('surname'),
  //   // },
  //   // {
  //   //   label: CONST.REGISTER.ID_LABEL,
  //   //   placeholder: CONST.REGISTER.ID_PLACEHOLDER,
  //   //   onChangeText: handleChange('idNumber'),
  //   // },
  //   // {
  //   //   label: CONST.REGISTER.MOBILE_LABEL,
  //   //   placeholder: CONST.REGISTER.MOBILE_PLACEHOLDER,
  //   //   keyboardType: 'phone-pad',
  //   //   onChangeText: handleChange('mobile'),
  //   //   isPhoneField: true,
  //   // },
  //   {
  //     label: CONST.REGISTER.MOBILE_LABEL,
  //     placeholder: CONST.REGISTER.MOBILE_PLACEHOLDER,
  //     keyboardType: 'phone-pad',
  //     onChangeText: handleChange('mobile'),
  //     value: form.mobile,
  //     isPhoneField: true,
  //     countryCode: form.countryCode,
  //     onChangeCountryCode: handleCountryCodeChange,
  //   },
  //   {
  //     label: CONST.REGISTER.EMAIL_LABEL,
  //     placeholder: CONST.REGISTER.EMAIL_PLACEHOLDER,
  //     keyboardType: 'email-address',
  //     value: form.email,
  //     onChangeText: handleChange('email'),
  //   },
  //   // {
  //   //   label: CONST.REGISTER.PASSWORD_LABEL,
  //   //   placeholder: CONST.REGISTER.PASSWORD_PLACEHOLDER,
  //   //   secureTextEntry: true,
  //   //   onChangeText: handleChange('password'),
  //   // },
  // ];
  const fields =
    registerType === 'mobile'
      ? [
          {
            label: CONST.REGISTER.MOBILE_LABEL,
            placeholder: CONST.REGISTER.MOBILE_PLACEHOLDER,
            keyboardType: 'phone-pad',
            onChangeText: handleChange('mobile'),
            value: form.mobile,
            isPhoneField: true,
            countryCode: form.countryCode,
            onChangeCountryCode: handleCountryCodeChange,
          },
        ]
      : [
          {
            label: CONST.REGISTER.EMAIL_LABEL,
            placeholder: CONST.REGISTER.EMAIL_PLACEHOLDER,
            keyboardType: 'email-address',
            value: form.email,
            onChangeText: handleChange('email'),
          },
        ];

  return (
    <RootView loading={isRegisterLoading || isOTPLoading}>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        automaticallyAdjustKeyboardInsets={true}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        enableOnAndroid={true}
        ref={scrollRef}
      >
        <WhiteCard
          navigation={navigation}
          title={CONST.REGISTER.TITLE}
          subtitle={CONST.REGISTER.SUBTITLE}
          fields={fields}
          leftArrow={false}
          scrollRef={scrollRef}
          buttonText={CONST.REGISTER.BUTTON_TEXT}
          onButtonPress={handleRegister}
          footerText={CONST.REGISTER.FOOTER_TEXT}
          footerLinkText={CONST.REGISTER.FOOTER_LINK_TEXT}
          onFooterPress={() => navigation.navigate('Login')}
          mainViewStyle={styles.mainViewStyle}
          showTabs={true}
          tabs={[
            { key: 'mobile', label: CONST.FORGOT_PASSWORD.TAB_MOBILE },
            { key: 'email', label: CONST.FORGOT_PASSWORD.TAB_EMAIL },
          ]}
          activeTab={registerType}
          onTabChange={setRegisterType}
        />
      </KeyboardAwareScrollView>
    </RootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: COLORS.BACKGROUND,
  },
  mainViewStyle: {
    width: '82%',
    alignSelf: 'center',
    // marginVertical: Matrics.ms(30),
    // paddingHorizontal: Matrics.ms(30),
  },
});

export default Register;
