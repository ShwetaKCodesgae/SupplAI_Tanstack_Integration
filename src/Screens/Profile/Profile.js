import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import ProfileCard from './Components/ProfileCard';
import { COLORS, CONST, IMAGES, Matrics, Typography } from '../../Config';
import Header from '../../Components/Common/Header';
import { RootView } from '../../Components/Common/RootView';
import InfoCard from './Components/InfoCard';
import { userData } from '../../Components/Common/JSONData';

const Profile = () => {
  const [profileData, setProfileData] = useState(userData);

  const renderDriverDetail = (label, value) => (
    <View style={styles.driverDetailView}>
      <View style={styles.detailsLabel}>
        <Text style={styles.label}>{label}:</Text>
      </View>
      <View style={styles.valueLabel}>
        <Text style={styles.item}>{value}</Text>
      </View>
    </View>
  );

  return (
    <RootView>
      <Header title="Profile" showRightIcon={true} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <ProfileCard title={CONST.PROFILE.PERSONAL_DETAILS}>
          <View style={styles.center}>
            <Image source={profileData.image} style={styles.avatar} />
            <Text
              style={styles.name}
            >{`${CONST.PROFILE.NAME} : ${profileData.name}`}</Text>
            <Text
              style={styles.code}
            >{`${CONST.PROFILE.USER_CODE} : ${profileData.userCode}`}</Text>
            {profileData.isActive && (
              <Text style={styles.status}>{CONST.PROFILE.ACTIVE_STATUS}</Text>
            )}
          </View>
        </ProfileCard>

        <ProfileCard
          title={CONST.PROFILE.DRIVER_DETAILS}
          extraTitleStyle={{ marginTop: Matrics.ms(8) }}
        >
          {renderDriverDetail(
            CONST.PROFILE.DRIVER_UID,
            profileData.driverDetails.uid,
          )}
          {renderDriverDetail(
            CONST.PROFILE.LICENSE_NUMBER,
            profileData.driverDetails.license,
          )}
          {renderDriverDetail(
            CONST.PROFILE.FLEET_NUMBER,
            profileData.driverDetails.fleet,
          )}
          {renderDriverDetail(
            CONST.PROFILE.LICENSE_EXPIRY,
            profileData.driverDetails.licenseExpiry,
          )}
          {renderDriverDetail(
            CONST.PROFILE.PDP_EXPIRY,
            profileData.driverDetails.pdpExpiry,
          )}
          {renderDriverDetail(
            CONST.PROFILE.EXPERIENCE,
            profileData.driverDetails.experience,
          )}
          {renderDriverDetail(
            CONST.PROFILE.VEHICLE_TYPE,
            profileData.driverDetails.vehicle,
          )}

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.actionBtn}>
              <Image source={IMAGES.PHONE} style={styles.icons} />
              <Text style={styles.actionText}>{CONST.PROFILE.CALL}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <View>
                <Image source={IMAGES.SEND} style={styles.icons} />
              </View>
              <Text style={styles.actionText}>{CONST.PROFILE.TRACK}</Text>
            </TouchableOpacity>
          </View>
        </ProfileCard>
        <Text style={styles.title}>{CONST.PROFILE.ADDITIONAL_INFO}</Text>

        <InfoCard
          icon1={<Image source={IMAGES.LOAD} style={styles.infoCardIcon} />}
          icon2={<Image source={IMAGES.TIMER} style={styles.infoCardIcon} />}
          label1="Active Trucks"
          label2="In Transit"
          value1="12"
          value2="28"
        />
      </ScrollView>
    </RootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  icons: {
    width: Matrics.ms(18),
    height: Matrics.ms(18),
    resizeMode: 'contain',
  },
  driverDetailView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailsLabel: {
    flex: 0.6,
  },
  valueLabel: {
    flex: 0.4,
  },
  title: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: 'bold',
    marginBottom: Matrics.ms(10),
    color: COLORS.INPUT_TEXT,
    marginLeft: Matrics.ms(15),
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCardIcon: {
    width: Matrics.ms(34),
    height: Matrics.ms(34),
    resizeMode: 'contain',
  },
  avatar: {
    width: Matrics.ms(70),
    height: Matrics.ms(70),
    borderRadius: Matrics.ms(35),
    marginBottom: Matrics.ms(10),
  },
  name: {
    fontSize: Typography.fontSizes.fs16,
    fontWeight: 'bold',
    color: COLORS.PRIMARY,
  },
  code: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.PLACEHOLDER_TEXT,
  },
  status: {
    marginTop: Matrics.ms(6),
    paddingHorizontal: Matrics.ms(14),
    paddingVertical: Matrics.ms(1),
    backgroundColor: COLORS.LIGHT_PARROTGREEN,
    color: COLORS.GREEN,
    fontWeight: 'bold',
    borderRadius: Matrics.ms(8),
    fontSize: Typography.fontSizes.fs10,
  },
  item: {
    fontSize: Typography.fontSizes.fs14,
    marginBottom: Matrics.ms(10),
    color: COLORS.INPUT_TEXT,
  },
  label: {
    fontWeight: 'bold',
    color: COLORS.LABEL_TEXT,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Matrics.ms(16),
    gap: Matrics.ms(10),
  },
  actionBtn: {
    flex: 1,
    paddingVertical: Matrics.ms(7),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Matrics.ms(15),
    borderWidth: 1,
    borderColor: COLORS.INPUT_BORDER,
    borderRadius: Matrics.ms(8),
    // marginHorizontal: Matrics.ms(),
  },
  actionText: {
    fontSize: Typography.fontSizes.fs14,
    color: COLORS.PRIMARY,
  },
});

export default Profile;
