import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { COLORS, CONST, IMAGES } from '../../Config';
import Header from '../../Components/Common/Header';
import WalletCard from './Components/WalletCard';
import WalletItem from './Components/WalletItem';
import WalletSummary from './Components/WalletSummary';
import { RootView } from '../../Components/Common/RootView';

const Wallet = () => {
  return (
    <RootView>

    <View style={styles.container}>
      <Header title={CONST.WALLET.DRIVER_WALLET} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <WalletCard />

        <Text style={styles.sectionTitle}>{CONST.WALLET.EARNINGS_BREAKDOWN}</Text>
        <WalletItem
          iconType="clock"
          title={CONST.WALLET.SLA_BONUS}
          subtitle={CONST.WALLET.ON_TIME_DELIVERY}
          amount="R500"
          amountColor={COLORS.GREEN}
          icon={IMAGES.BONUS}
        />
        <WalletItem
          iconType="shield"
          title={CONST.WALLET.VIOLATION_BONUS}
          subtitle={CONST.WALLET.ON_TIME_DELIVERY}
          amount="R50"
          amountColor={COLORS.GREEN}
          icon={IMAGES.BONUS1}

        />
        <WalletItem
          iconType="violation"
          title={CONST.WALLET.VIOLATION_BONUS}
          subtitle={CONST.WALLET.ON_TIME_DELIVERY}
          amount="R50"
          amountColor={COLORS.GREEN}
          icon={IMAGES.PUMP}
        />

        <Text style={styles.sectionTitle}>{CONST.WALLET.PERFORMANCE_SUMMARY}</Text>
        <WalletSummary
  icon={<Image source={IMAGES.TRENDING_UP} style={{ width: 20, height: 20 }} />}
  amountText="+R500 On Time"
  description="100% delivery compliance"
  variant="green"
/>

// For blue card
<WalletSummary
  icon={<Image source={IMAGES.BONUS1} style={{ width: 20, height: 20 }} />}
  amountText="+R500 No Violations"
  description="Clean driving record"
  variant="blue"
/>
      </ScrollView>
    </View>
    </RootView>
  );
};

export default Wallet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.SCREEN_BG,
  },
  scrollContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 12,
    color: COLORS.BLACK,
  },
});
