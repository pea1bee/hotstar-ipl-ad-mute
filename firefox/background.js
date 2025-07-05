const targetAdIds = [
  "PARLE_20_20",
  "PARLE_MARIE",
  "KAMLA_PASAND",
  "VIMAL",
  "MY11C",
  "POKERBAAZI",
  "POKER_BAAZI",
  "POLICY_BAZAAR",
  "PR-25-011191_TATAIPL2025_IPL18_ipl18HANGOUTEVR20sEng_English_VCTA_NA", //sidhu ipl ad
  "PR-25-012799_TATAIPL2025_IPL18_IPL18BHOJPURI20sBHOmob_Hindi_VCTA_20",
  "POKERBAZI_NIGHT_CLUB_MOBILE_HINDI_20_IPL25",
  "FINAL_KAMLA_PASAND",
  "DREAM11",
  "PARLE",
  "GIC_HEALTH",
  "PARLE_20_20",
  "HIDE_AND_SEEK",
  "GOOGLE",
  "GIC_INSURANCE",
  "KOHLER_SHOWERS",
  "TATAIPL2025",
  "PARLE_HAPPY_HAPPY",
  "GIC_CAR_INSURANCE",
  "CAMPA_ENERGY"
];

const MUTE_ALL_ADS = true; // Set to true to mute all ads
const CLAMP_AD_DURATION = 40; // Set based on empirical data from Sports ads

const durationRegexes = [
  /(\d{1,3})s(?:Eng(?:lish)?|Hin(?:di)?)/i,      // "20sEng", "15sHindi", "10sHin"
  /(?:HIN|ENG|HINDI|ENGLISH)[^\d]*(\d{1,3})/i    // "HIN_10", "ENG_15"
];

console.log("Hotstar Adblocker extension loaded");

browser.webRequest.onBeforeRequest.addListener(
  async (details) => {
    const url = new URL(details.url);
    const adName = url.searchParams.get("adName");
    console.log(`Ad id: ${adName}`);

    if (adName) {
      const adIdMatch = MUTE_ALL_ADS || targetAdIds.some((id) => adName.includes(id));

      if (adIdMatch) {
        let durationSec = 10;
        for (const regex of durationRegexes) {
          const match = adName.match(regex);
          if (match) {
            durationSec = Math.min(CLAMP_AD_DURATION, parseInt(match[1], 10));
            break;
          }
        }

        console.log(`Muting ${adName} for ${durationSec} seconds`);

        const tabs = await browser.tabs.query({ url: "*://*.hotstar.com/*" });

        for (const tab of tabs) {
          if (!tab.mutedInfo.muted) {
            browser.tabs.update(tab.id, { muted: true });
          //  console.log(`Muted tab ${tab.id}`);

            setTimeout(() => {
              browser.tabs.get(tab.id, (updatedTab) => {
                if (updatedTab && updatedTab.mutedInfo.muted) {
                  browser.tabs.update(tab.id, { muted: false });
                //  console.log(`Unmuted tab ${tab.id}`);
                }
              });
            }, (durationSec * 1000) - 100); // some buffer for next tracking pixel
          }
        }
      }
    }
  },
  {
    urls: ["*://bifrost-api.hotstar.com/v1/events/track/ct_impression*"]
  }
);
