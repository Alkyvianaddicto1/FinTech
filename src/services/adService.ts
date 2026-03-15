import { 
  InterstitialAd, 
  RewardedAd, 
  BannerAd, 
  TestIds, 
  AdEventType, 
  MobileAds,
  BannerAdSize
} from 'react-native-google-mobile-ads';

// Initialize the SDK
MobileAds().initialize();

export const ENABLE_ADS = true;

// Use Test IDs in development, your real IDs in production
export const INTERSTITIAL_ID = __DEV__ ? TestIds.INTERSTITIAL : 'your-real-id';
export const REWARDED_ID = __DEV__ ? TestIds.REWARDED : 'your-real-id';

export async function showInterstitialIfEnabled() {
  if (!ENABLE_ADS) return;

  const interstitial = InterstitialAd.createForAdRequest(INTERSTITIAL_ID);
  
  interstitial.addAdEventListener(AdEventType.LOADED, () => {
    interstitial.show();
  });

  interstitial.load();
}

export async function showRewardedIfEnabled() {
  if (!ENABLE_ADS) return;

  const rewarded = RewardedAd.createForAdRequest(REWARDED_ID);

  rewarded.addAdEventListener(AdEventType.LOADED, () => {
    rewarded.show();
  });

  rewarded.load();
}