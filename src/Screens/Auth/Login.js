import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';
import WhiteCard from '../../Components/Common/WhiteCard';
import { COLORS, CONST, Matrics, Typography } from '../../Config';
import { RootView } from '../../Components/Common/RootView';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useSelector } from 'react-redux';
import { useAuthActions, useHomeActions } from '../../Redux/Hooks';
import ToastMessage from '../../Helpers/ToastMessage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({ navigation }) => {
  const Auth = useSelector(state => state?.Auth);
  const Home = useSelector(state => state?.Home);

  const { loginUser, resetAuth } = useAuthActions();
  const { timerStatusData } = useHomeActions();
  const [loginType, setLoginType] = useState('userCode');
  const [userCode, setUserCode] = useState('');
  const [pin, setPin] = useState('');
  // const [email, setEmail] = useState('xyz6544342@abc.com');abc.def@xyz.com
  const [email, setEmail] = useState('abc.def@xyz.com');

  // const [email, setEmail] = useState('demo.driver@freight.com');
  // const [email, setEmail] = useState('john.smith@supplai.com');
  // const [password, setPassword] = useState('Aniket123');
  const [password, setPassword] = useState('Aniket@123');

  // const [password, setPassword] = useState('123456');
  const scrollRef = useRef();
  const [loginLoading, setLoginLoading] = useState(false);
  // useEffect(() => {
  //   timerStatusData(Auth?.initialtoken);
  // }, []);

  // useEffect(() => {
  //   if (Home?.isTimerStatus === true) {
  //     console.log(Home?.timerStatusData, 'timerStatusDatatimerStatusData');
  //   }
  // }, [Home?.isTimerStatus]);
  // Clear any previous auth state when component mounts
  useEffect(() => {
    // Reset any global auth tokens
    if (global.accessToken) {
      global.accessToken = null;
    }
    // Reset Auth state to clear any previous login attempts
    resetAuth();
  }, []);

  useEffect(() => {
    getSuccessUserLogin();
  }, [Auth?.isUserloggedIn]);

  function getSuccessUserLogin() {
    if (Auth?.isUserloggedIn === true && loginLoading) {
      try {
        setLoginLoading(false);
        console.log(Auth?.loginUserData, 'loginUserDataloginUserData');
        // ToastMessage.success(Auth?.message);
        AsyncStorage.setItem('AuthToken', Auth?.initialtoken);
        // Use replace instead of reset to avoid navigation stack issues
        navigation.navigate('Dashboard');
      } catch (error) {
        console.error('Navigation error:', error);
        ToastMessage.error('Navigation failed. Please try again.');
      }
    } else if (Auth?.isUserloggedIn === false && loginLoading) {
      setLoginLoading(false);
      console.log(Auth?.loginUserData, 'loginUserData');
      ToastMessage.error(Auth?.message);
    }
  }

  function loginUserApiCall() {
    try {
      setLoginLoading(true);
      let params = {
        userCodeOrEmail: email ? email : userCode,
        password: password,
      };
      console.log('Login params:', params);
      loginUser(params);
    } catch (error) {
      console.error('Login API call error:', error);
      setLoginLoading(false);
      ToastMessage.error('Login failed. Please try again.');
    }
  }

  function onLoginPress() {
    const trimmedUserCode = userCode?.trim();
    const trimmedEmail = email?.trim();
    const trimmedPassword = password?.trim();

    if (loginType === 'userCode' && !trimmedUserCode) {
      ToastMessage.error('User code is required');
    } else if (loginType === 'email' && !trimmedEmail) {
      ToastMessage.error('Email is required');
    } else if (!trimmedPassword) {
      ToastMessage.error('Password is required');
    } else {
      loginUserApiCall();
    }
  }

  const fields =
    loginType === 'userCode'
      ? [
          {
            label: CONST.LOGIN.USER_CODE_LABEL,
            placeholder: CONST.LOGIN.USER_CODE_PLACEHOLDER,
            value: userCode,
            onChangeText: setUserCode,
          },
          // {
          //   label: CONST.LOGIN.PIN_LABEL,
          //   placeholder: CONST.LOGIN.PIN_PLACEHOLDER,
          //   value: pin,
          //   onChangeText: setPin,
          //   secureTextEntry: true,
          // },
          {
            label: CONST.LOGIN.PASSWORD_LABEL,
            placeholder: CONST.LOGIN.PASSWORD_PLACEHOLDER,
            value: password,
            onChangeText: setPassword,
            secureTextEntry: false,
          },
        ]
      : [
          {
            label: CONST.LOGIN.EMAIL_LABEL,
            placeholder: CONST.LOGIN.EMAIL_PLACEHOLDER,
            value: email,
            onChangeText: setEmail,
            keyboardType: 'email-address',
          },
          {
            label: CONST.LOGIN.PASSWORD_LABEL,
            placeholder: CONST.LOGIN.PASSWORD_PLACEHOLDER,
            value: password,
            onChangeText: setPassword,
            secureTextEntry: false,
          },
        ];

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      <TouchableOpacity
        activeOpacity={CONST.activeOpacity}
        style={[styles.tab, loginType === 'userCode' && styles.activeTab]}
        onPress={() => setLoginType('userCode')}
      >
        <Text style={styles.tabText}>{CONST.LOGIN.TAB_USER_CODE}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={CONST.activeOpacity}
        style={[styles.tab, loginType === 'email' && styles.activeTab]}
        onPress={() => setLoginType('email')}
      >
        <Text style={styles.tabText}>{CONST.LOGIN.TAB_EMAIL}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <RootView loading={loginLoading}>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        automaticallyAdjustKeyboardInsets={true}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        ref={scrollRef}
      >
        <WhiteCard
          scrollRef={scrollRef}
          title={CONST.LOGIN.TITLE}
          subtitle={CONST.LOGIN.SUBTITLE}
          fields={fields}
          showTabs={true}
          tabs={[
            { key: 'userCode', label: CONST.LOGIN.TAB_USER_CODE },
            { key: 'email', label: CONST.LOGIN.TAB_EMAIL },
          ]}
          activeTab={loginType}
          onTabChange={setLoginType}
          leftArrow={false}
          navigation={navigation}
          buttonText={CONST.LOGIN.BUTTON}
          onButtonPress={onLoginPress}
          renderTabs={renderTabs}
          extraFooterComponent={
            <TouchableOpacity
              activeOpacity={CONST.activeOpacity}
              style={styles.forgotTextWrapper}
              onPress={() =>
                navigation.navigate(
                  // loginType != 'userCode' ? 'ForgotPassword' : '',
                  'ForgotPassword',
                  {
                    email: email,
                    userCode: userCode,
                  },
                )
              }
            >
              <Text style={styles.forgotText}>
                {CONST.LOGIN.FORGOT_PASSWORD}
                {/* {loginType === 'userCode'
                  ? CONST.LOGIN.FORGOT_PIN
                  : CONST.LOGIN.FORGOT_PASSWORD} */}
              </Text>
            </TouchableOpacity>
          }
          footerText={CONST.LOGIN.FOOTER_TEXT}
          footerLinkText={CONST.LOGIN.FOOTER_LINK_TEXT}
          onFooterPress={() => navigation.navigate('Register')}
          mainViewStyle={styles.mainViewStyle}
        />
      </KeyboardAwareScrollView>
    </RootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainViewStyle: {
    width: '82%',
    alignSelf: 'center',
    marginVertical: Matrics.ms(50),
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: Matrics.ms(10),
    marginBottom: Matrics.ms(20),
    backgroundColor: COLORS.TAB_INACTIVE,
    paddingVertical: Matrics.ms(6),
    paddingHorizontal: Matrics.ms(6),
    borderRadius: Matrics.ms(30),
  },
  tab: {
    paddingVertical: Matrics.ms(6),
    paddingHorizontal: Matrics.ms(20),
    borderRadius: Matrics.ms(20),
    backgroundColor: COLORS.TAB_INACTIVE,
  },
  activeTab: {
    backgroundColor: COLORS.TAB_ACTIVE,
  },
  tabText: {
    color: COLORS.SECONDARY,
  },
  forgotTextWrapper: {
    alignSelf: 'flex-end',
    marginTop: Matrics.ms(4),
  },
  forgotText: {
    fontSize: Typography.fontSizes.fs12,
    color: COLORS.LABEL_TEXT,
  },
});

export default Login;
