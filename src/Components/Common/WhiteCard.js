import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Keyboard,
} from 'react-native';
import { CONST, IMAGES, Matrics, Typography } from '../../Config';
import { COLORS } from '../../Config';
const WhiteCard = ({
  title,
  subtitle,
  fields = [],
  buttonText,
  onButtonPress,
  footerText,
  footerLinkText,
  onFooterPress,
  renderTabs,
  extraFooterComponent,
  mainViewStyle,
  scrollRef,
  navigation,
  leftArrow = true,

  // New props for tabs
  showTabs = false,
  tabs = [],
  activeTab = '',
  onTabChange = () => {},
}) => {
  const inputRefs = useRef([]);
  const [countryCode, setCountryCode] = useState('+65');

  return (
    <View style={[styles.card, mainViewStyle]}>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity
          style={{ flex: 0.1 }}
          activeOpacity={CONST.activeOpacity}
          onPress={() => navigation.goBack()}
        >
          {leftArrow && (
            <Image
              source={IMAGES.MOVELEFT}
              style={[styles.icon, { alignSelf: 'center' }]}
            />
          )}
        </TouchableOpacity>
        <View style={[styles.header, { flex: 0.8 }]}>
          <Image source={IMAGES.SUPPLICON} style={styles.icon} />
          <Text style={styles.iconText}>{CONST.REGISTER.SUPPLAI_FREIGHT}</Text>
        </View>
        <View style={{ flex: 0.1 }}></View>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      {/* {renderTabs && <View style={styles.tabContainer}>{renderTabs()}</View>} */}
      {showTabs && tabs?.length > 0 && (
        <View style={styles.tabsContainer}>
          {tabs.map(tab => {
            const isActive = tab.key === activeTab;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[styles.tab, isActive && styles.activeTab]}
                onPress={() => onTabChange(tab.key)}
                activeOpacity={CONST.activeOpacity}
              >
                <Text
                  style={[styles.tabText, isActive && styles.activeTabText]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {fields.map((field, index) => (
        <View key={index} style={styles.inputGroup}>
          {field.label && <Text style={styles.label}>{field.label}</Text>}

          {field.isPhoneField ? (
            <View style={styles.phoneInputContainer}>
              {/* <TextInput
                style={styles.countryCodeInput}
                value={field.countryCode}
                onChangeText={field.onChangeCountryCode}
                keyboardType="phone-pad"
                maxLength={3}
                placeholder="+91"
                placeholderTextColor={COLORS.PLACEHOLDER_TEXT}
              />
              <View style={styles.divider} /> */}
              <TextInput
                ref={ref => (inputRefs.current[index] = ref)}
                style={styles.phoneInput}
                placeholder={field.placeholder}
                value={field.value}
                onChangeText={field.onChangeText}
                keyboardType={field.keyboardType || 'default'}
                returnKeyType={index === fields.length - 1 ? 'done' : 'next'}
                blurOnSubmit={false}
                onSubmitEditing={() => {
                  if (index < fields.length - 1) {
                    inputRefs.current[index + 1]?.focus();
                  } else {
                    Keyboard.dismiss();
                  }
                }}
                placeholderTextColor={COLORS.PLACEHOLDER_TEXT}
              />
            </View>
          ) : (
            <TextInput
              ref={ref => (inputRefs.current[index] = ref)}
              style={styles.input}
              placeholder={field.placeholder}
              value={field.value}
              onChangeText={field.onChangeText}
              secureTextEntry={field.secureTextEntry}
              keyboardType={field.keyboardType || 'default'}
              returnKeyType={index === fields.length - 1 ? 'done' : 'next'}
              blurOnSubmit={false}
              autoCapitalize="none"
              onSubmitEditing={() => {
                if (index < fields.length - 1) {
                  inputRefs.current[index + 1]?.focus();
                } else {
                  Keyboard.dismiss();
                }
              }}
              placeholderTextColor={COLORS.PLACEHOLDER_TEXT}
            />
          )}
        </View>
      ))}

      {extraFooterComponent}

      <TouchableOpacity
        style={styles.button}
        activeOpacity={CONST.activeOpacity}
        onPress={onButtonPress}
      >
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>

      {footerText && footerLinkText && (
        <Text style={styles.footer}>
          {footerText}{' '}
          <Text style={styles.footerLink} onPress={onFooterPress}>
            {footerLinkText}
          </Text>
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: Matrics.ms(15),
    padding: Matrics.ms(24),
    elevation: 0.5,
  },
  container: { flex: 1, justifyContent: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Matrics.ms(10),
  },
  icon: {
    width: Matrics.ms(20),
    height: Matrics.ms(20),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  iconText: {
    textAlign: 'center',
    fontSize: Typography.fontSizes.fs14,
    fontWeight: '600',
    color: COLORS.INPUT_TEXT,
  },
  title: {
    fontSize: Typography.fontSizes.fs20,
    fontWeight: 'bold',
    marginBottom: Matrics.ms(4),
    textAlign: 'center',
    marginTop: Matrics.ms(18),
    color: COLORS.INPUT_TEXT,
  },
  subtitle: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.GRAY,
    marginBottom: Matrics.ms(20),
    textAlign: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: Matrics.ms(10),
    alignSelf: 'center',
    marginBottom: Matrics.ms(20),
    backgroundColor: COLORS.TAB_INACTIVE,
    paddingVertical: Matrics.ms(5),
    paddingHorizontal: Matrics.ms(5),
    borderRadius: Matrics.ms(30),
  },
  inputGroup: {
    marginBottom: Matrics.ms(12),
  },
  label: {
    fontSize: Typography.fontSizes.fs14,
    marginBottom: Matrics.ms(4),
    color: COLORS.LABEL_TEXT,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.OTHERBG,
    paddingHorizontal: Matrics.ms(12),
    paddingVertical: Matrics.ms(6),
    borderRadius: Matrics.ms(8),
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.INPUT_TEXT,
  },
  button: {
    backgroundColor: COLORS.BUTTON_BACKGROUND,
    paddingVertical: Matrics.ms(6),
    borderRadius: Matrics.ms(8),
    marginTop: Matrics.ms(10),
  },
  buttonText: {
    color: COLORS.BUTTON_TEXT,
    textAlign: 'center',
    fontWeight: '400',
    fontSize: Typography.fontSizes.fs14,
  },
  footer: {
    marginTop: Matrics.ms(16),
    textAlign: 'center',
    fontSize: Typography.fontSizes.fs13,
    color: COLORS.FOOTER_TEXT,
  },
  footerLink: {
    color: COLORS.FOOTER_LINK,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    paddingBottom: Matrics.ms(5),
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.OTHERBG,
    borderRadius: Matrics.ms(8),
    paddingHorizontal: Matrics.ms(8),
  },

  countryCodeBox: {
    paddingRight: Matrics.ms(8),
    marginRight: Matrics.ms(8),
    borderRightWidth: 1,
    borderRightColor: COLORS.INPUT_BORDER,
  },

  countryCodeText: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.INPUT_TEXT,
  },

  phoneInput: {
    flex: 1,
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.INPUT_TEXT,
    paddingVertical: Matrics.ms(6),
  },
  countryCodeInput: {
    width: Matrics.ms(35),
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.INPUT_TEXT,
    paddingVertical: Matrics.ms(6),
  },

  divider: {
    width: 1,
    height: '100%',
    backgroundColor: COLORS.INPUT_BORDER,
    marginHorizontal: Matrics.ms(8),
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
  activeTabText: {
    color: COLORS.CARD_BACKGROUND,
    fontWeight: '600',
  },
});

export default WhiteCard;
