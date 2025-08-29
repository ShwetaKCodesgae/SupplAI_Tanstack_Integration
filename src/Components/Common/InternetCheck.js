import NetInfo from '@react-native-community/netinfo';

async function InternectCheck() {
  return await (
    await NetInfo.fetch()
  ).isConnected;
}
export default InternectCheck;
