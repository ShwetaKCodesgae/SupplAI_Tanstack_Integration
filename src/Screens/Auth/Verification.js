// import React, { useEffect, useRef, useState } from 'react';
// import { View, TextInput, StyleSheet } from 'react-native';
// import WhiteCard from '../../Components/Common/WhiteCard';
// import { CONST, COLORS, Matrics, Typography } from '../../Config';
// import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// import { RootView } from '../../Components/Common/RootView';
// import { useSelector } from 'react-redux';
// import { useAuthActions } from '../../Redux/Hooks';
// import { Popup } from '../../Helpers';
// import ToastMessage from '../../Helpers/ToastMessage';
// import {
//   CodeField,
//   Cursor,
//   useBlurOnFulfill,
//   useClearByFocusCell,
// } from 'react-native-confirmation-code-field';
// import CountDown from 'react-native-countdown-fixed';

// const Verification = ({ navigation, route }) => {
//   const Auth = useSelector(state => state?.Auth);
//   const { verifyOTP } = useAuthActions();
//   const [isOTPLoading, setIsOTPLoading] = useState(false);

//   const [otp, setOtp] = useState(
//     ['', '', '', '', '', ''],
//     // route?.params?.devOTP
//     //   ? route?.params?.devOTP.split('').slice(0, 6)
//     //   : ['', '', '', '', '', ''],
//   );
//   const [value, setValue] = useState('');
//   const CELL_COUNT = 6;
//   const [expiredTime, setExpiredTime] = useState(CONST.EXPIRED_TIME);
//   const [isResendLoading, setIsResendLoading] = useState(false);

//   const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
//   const [props, getCellOnLayoutHandler] = useClearByFocusCell({
//     value,
//     setValue,
//   });

//   console.log(
//     route?.params?.devOTP,
//     'otppppp',
//     route?.params?.phoneNumber,
//     route?.params?.screen,
//   );

//   const inputs = useRef([]);
//   const scrollRef = useRef();

//   useEffect(() => {
//     getSuccessVerifyOTP();
//   }, [Auth?.isOTPVerified]);

//   function getSuccessVerifyOTP() {
//     if (Auth?.isOTPVerified === true && isOTPLoading) {
//       global.accessToken = Auth?.initialtoken;
//       setIsOTPLoading(false);
//       ToastMessage.success(Auth?.message);
//       navigation.navigate(
//         route?.params?.screen === 'ForgotPassword' ? 'ResetPassword' : 'SetPin',
//         {
//           devOTP: Auth?.forgotPasswordData?.data?.devOTP,
//           phoneNumber: Auth?.forgotPasswordData?.data?.phoneNumber ?? '',
//         },
//       );
//     } else if (Auth?.isOTPVerified === false && isOTPLoading) {
//       setIsOTPLoading(false);
//       console.log(Auth?.message, 'isOTPVerifiedMSG');
//       ToastMessage.error(Auth?.message);
//     }
//   }

//   function verifyOTPApiCall() {
//     setIsOTPLoading(true);
//     let params = {
//       phoneNumber: route?.params?.phoneNumber,
//       otpCode: otp.join(''),
//     };
//     verifyOTP(params);
//   }

//   const handleChange = (text, index) => {
//     if (/^\d?$/.test(text)) {
//       const newOtp = [...otp];
//       newOtp[index] = text;
//       setOtp(newOtp);
//       if (text && index < inputs.current.length - 1) {
//         inputs.current[index + 1].focus();
//       }
//     }
//   };

//   const onVerifyPress = () => {
//     verifyOTPApiCall();
//   };
//   const renderOTPFields = () => (
//     <View style={styles.otpContainer}>
//       {otp.map((digit, i) => (
//         <TextInput
//           key={i}
//           ref={ref => (inputs.current[i] = ref)}
//           value={digit}
//           onChangeText={text => handleChange(text, i)}
//           maxLength={1}
//           style={styles.otpInput}
//           keyboardType="numeric"
//           returnKeyType={i === otp.length - 1 ? 'done' : 'next'}
//         />
//       ))}
//     </View>
//   );
//   // const renderOTPFields = () => (
//   //   <View style={styles.otpWrapper}>
//   //     <CodeField
//   //       ref={ref}
//   //       {...props}
//   //       value={value}
//   //       onChangeText={text => {
//   //         setValue(text);
//   //         if (text.length === CELL_COUNT) {
//   //           // Auto-dismiss keyboard
//   //         }
//   //       }}
//   //       cellCount={CELL_COUNT}
//   //       rootStyle={styles.codeFieldRoot}
//   //       keyboardType="number-pad"
//   //       textContentType="oneTimeCode"
//   //       autoFocus={true}
//   //       renderCell={({ index, symbol, isFocused }) => (
//   //         <View
//   //           onLayout={getCellOnLayoutHandler(index)}
//   //           key={index}
//   //           style={[styles.cellRoot, isFocused && styles.focusCell]}
//   //         >
//   //           <Text style={styles.cellText}>
//   //             {symbol || (isFocused ? <Cursor /> : '-')}
//   //           </Text>
//   //         </View>
//   //       )}
//   //     />
//   //   </View>
//   // );

//   return (
//     <RootView>
//       <KeyboardAwareScrollView
//         style={styles.container}
//         contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
//         automaticallyAdjustKeyboardInsets={true}
//         keyboardShouldPersistTaps="handled"
//         enableOnAndroid={true}
//         ref={scrollRef}
//       >
//         <WhiteCard
//           scrollRef={scrollRef}
//           title={CONST.VERIFICATION.TITLE}
//           subtitle={CONST.VERIFICATION.SUBTITLE + route?.params?.phoneNumber}
//           buttonText={CONST.VERIFICATION.BUTTON}
//           onButtonPress={onVerifyPress}
//           extraFooterComponent={renderOTPFields()}
//           mainViewStyle={styles.mainViewStyle}
//           navigation={navigation}
//         />
//       </KeyboardAwareScrollView>
//     </RootView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   mainViewStyle: {
//     width: '82%',
//     alignSelf: 'center',
//     paddingHorizontal: Matrics.ms(30),
//   },
//   otpContainer: {
//     flexDirection: 'row',
//     marginTop: Matrics.ms(25),
//     gap: Matrics.ms(7),
//     alignSelf: 'center',
//   },
//   otpInput: {
//     borderWidth: 1,
//     borderColor: COLORS.INPUT_BORDER,
//     borderRadius: 8,
//     textAlign: 'center',
//     fontSize: Typography.fontSizes.fs18,
//     width: Matrics.ms(37),
//     height: Matrics.ms(40),
//     justifyContent: 'center',
//     backgroundColor: COLORS.CARD_BACKGROUND,
//   },
// });

// export default Verification;

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Keyboard,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import CountDown from 'react-native-countdown-fixed';

import WhiteCard from '../../Components/Common/WhiteCard';
import { CONST, COLORS, Matrics, Typography } from '../../Config';
import { RootView } from '../../Components/Common/RootView';
import { useAuthActions } from '../../Redux/Hooks';
import ToastMessage from '../../Helpers/ToastMessage';

const CELL_COUNT = 6;

const Verification = ({ navigation, route }) => {
  const Auth = useSelector(state => state?.Auth);
  const { verifyOTP, resendOTP } = useAuthActions();

  const [otp, setOtp] = useState('');
  const [isOTPLoading, setIsOTPLoading] = useState(false);
  const [isResendOtpLoading, setIsResendOtpLoading] = useState(false);
  const [expiredTime, setExpiredTime] = useState(CONST.EXPIRED_TIME);

  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  useEffect(() => {
    setExpiredTime(CONST.EXPIRED_TIME);
  }, []);

  useEffect(() => {
    if (Auth?.isOTPVerified === true && isOTPLoading) {
      global.accessToken = Auth?.initialtoken;
      setIsOTPLoading(false);
      ToastMessage.success(Auth?.message);
      navigation.navigate(
        route?.params?.screen === 'ForgotPassword' ? 'ResetPassword' : 'SetPin',
        {
          devOTP: Auth?.forgotPasswordData?.data?.devOTP,
          phoneNumber: Auth?.forgotPasswordData?.data?.phoneNumber ?? '',
        },
      );
    } else if (Auth?.isOTPVerified === false && isOTPLoading) {
      setIsOTPLoading(false);
      ToastMessage.error(Auth?.message);
    }
  }, [Auth?.isOTPVerified]);

  useEffect(() => {
    if (Auth?.isOTPResend === true && isResendOtpLoading) {
      global.accessToken = Auth?.initialtoken;
      setIsResendOtpLoading(false);
      ToastMessage.success(
        Auth?.message + ' Your OTP is ' + Auth?.resendOTPData?.data?.devOTP,
      );
      setExpiredTime(CONST.EXPIRED_TIME);
      setOtp('');
    } else if (Auth?.isOTPResend === false && isResendOtpLoading) {
      setIsResendOtpLoading(false);
      ToastMessage.error(Auth?.message);
    }
  }, [Auth?.isOTPResend]);
  const verifyOTPApiCall = () => {
    if (otp.trim().length !== CELL_COUNT) {
      ToastMessage.error(CONST.VERIFICATION.INVALID_CODE);
      return;
    }
    setIsOTPLoading(true);
    const params = {
      phoneNumber: route?.params?.phoneNumber,
      otpCode: otp,
    };
    verifyOTP(params);
  };

  const onResendOtpClick = () => {
    setIsResendOtpLoading(true);
    resendOTP({ phoneNumber: route?.params?.phoneNumber });
  };

  const renderOTPFields = () => (
    <View style={styles.codeFieldContainer}>
      <CodeField
        ref={ref}
        {...props}
        value={otp}
        onChangeText={text => {
          setOtp(text);
          if (text.length === CELL_COUNT) Keyboard.dismiss();
        }}
        cellCount={CELL_COUNT}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({ index, symbol, isFocused }) => (
          <View
            onLayout={getCellOnLayoutHandler(index)}
            key={index}
            style={[styles.cellRoot, isFocused && styles.focusCell]}
          >
            <Text style={styles.cellText}>
              {symbol || (isFocused ? <Cursor /> : '-')}
            </Text>
          </View>
        )}
      />
      <View style={styles.resendContainer}>
        {expiredTime != null ? (
          <View style={styles.countdownView}>
            <Text style={styles.resendText}>{CONST.VERIFICATION.RESEND}</Text>
            <CountDown
              until={expiredTime}
              onFinish={() => setExpiredTime(null)}
              size={10}
              timeToShow={['M', 'S']}
              timeLabels={{ m: null, s: null }}
              digitStyle={styles.countdownDigit}
              digitTxtStyle={styles.digitText}
              separatorStyle={styles.separator}
              showSeparator={true}
            />
          </View>
        ) : (
          <TouchableOpacity
            onPress={onResendOtpClick}
            activeOpacity={CONST.activeOpacity}
          >
            <Text style={[styles.resendText, { color: COLORS.BUTTONCOLOR }]}>
              {CONST.VERIFICATION.RESEND}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <RootView loading={isOTPLoading || isResendOtpLoading}>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        enableOnAndroid
      >
        <WhiteCard
          title={CONST.VERIFICATION.TITLE}
          subtitle={`${CONST.VERIFICATION.SUBTITLE}${route?.params?.phoneNumber}`}
          buttonText={CONST.VERIFICATION.BUTTON}
          onButtonPress={verifyOTPApiCall}
          extraFooterComponent={renderOTPFields()}
          mainViewStyle={styles.mainViewStyle}
          navigation={navigation}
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
    paddingHorizontal: Matrics.ms(30),
  },
  codeFieldContainer: {
    marginTop: Matrics.ms(25),
    alignSelf: 'center',
  },
  codeFieldRoot: {
    width: Matrics.ms(260),
    marginTop: Matrics.ms(10),
    marginBottom: Matrics.ms(10),
  },
  cellRoot: {
    width: Matrics.ms(35),
    height: Matrics.ms(35),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: Matrics.ms(5),
    borderColor: COLORS.INPUT_BORDER,
    borderBottomColor: COLORS.INPUT_BORDER,
    borderBottomWidth: 1,
  },
  cellText: {
    fontSize: Typography.fontSizes.fs18,
    color: COLORS.BLACK,
    // fontFamily: Typography.fontFamily.GoogleSans.Bold,
  },
  focusCell: {
    borderBottomColor: COLORS.BLACK,
    borderWidth: 1,
  },
  resendContainer: {
    alignItems: 'center',
    marginTop: Matrics.ms(10),
  },
  resendText: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.BLACK,
    // fontFamily: Typography.fontFamily.GoogleSans.Bold,
    marginRight: Matrics.ms(8),
  },
  countdownView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countdownDigit: {
    width: Matrics.ms(18),
    height: Matrics.ms(18),
  },
  digitText: {
    color: COLORS.BLACK,
    fontSize: Typography.fontSizes.fs14,
    // fontFamily: Typography.fontFamily.GoogleSans.Medium,
  },
  separator: {
    marginHorizontal: 4,
    color: COLORS.BLACK,
  },
});

export default Verification;
