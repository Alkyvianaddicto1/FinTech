// Simple AdMob hooks for MVP; replace test IDs with real ones in production.
import { AdMobBanner, AdMobInterstitial, AdMobRewarded } from 'expo-ads-admob';

export const ENABLE_ADS = true;

export const BANNER_AD_UNIT_ID = 'ca-app-pub-3940256099942544/6300978111'; // test banner
export const INTERSTITIAL_AD_UNIT_ID = 'ca-app-pub-3940256099942544/1033173712'; // test interstitial
export const REWARDED_AD_UNIT_ID = 'ca-app-pub-3940256099942544/5224354917'; // test rewarded

export { AdMobBanner };

export async function showInterstitialIfEnabled() {
  if (!ENABLE_ADS) return;
  try {
    await AdMobInterstitial.setAdUnitID(INTERSTITIAL_AD_UNIT_ID);
    await AdMobInterstitial.requestAdAsync();
    await AdMobInterstitial.showAdAsync();
  } catch {
    // ignore failures in MVP
  }
}

export async function showRewardedIfEnabled() {
  if (!ENABLE_ADS) return;
  try {
    await AdMobRewarded.setAdUnitID(REWARDED_AD_UNIT_ID);
    await AdMobRewarded.requestAdAsync();
    await AdMobRewarded.showAdAsync();
  } catch {
    // ignore failures in MVP
  }
}

