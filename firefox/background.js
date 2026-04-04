const targetAdIds = [
  // 2025 IPL ads
  "PARLE_MARIE",
  "KAMLA_PASAND",
  "VIMAL",
  "MY11C",
  "POKERBAAZI",
  "POKER_BAAZI",
  "POLICY_BAZAAR",
  "PR-25-011191_TATAIPL2025_IPL18_ipl18HANGOUTEVR20sEng_English_VCTA_NA", // sidhu ipl ad
  "PR-25-012799_TATAIPL2025_IPL18_IPL18BHOJPURI20sBHOmob_Hindi_VCTA_20",
  // 2026 IPL ads
  "BKT",         // BKT Tyres — CPH000027048_BKT_TYRES_PRODUCT_FILM_ENG_10_SPOT_030426
  "TADKAFERRY",  // Hotstar Original promo — PR-26-023116_IPL26_TadkaFerry_JHSFERRY15SHIN_Hindi_VCTA_15
  "PR-26-022934", // IPL19 Wakhre's Swag promo — PR-26-022934_IPL26_IPL19_IPL19Wakhraswagevr10sHHEng_English_VCTA_10
  "PR-26-022970", // IPL19 Rishabh Pant promo — PR-26-022970_IPL26_IPL19_IPL19RISBHEVR10ENGmob_English_VCTA_10
  "PR-26-",      // catch-all for 2026 IPL promo ads (PR-26-XXXXXX prefix)
];

const MUTE_ALL_ADS = false; // Set to true to mute all ads

const durationRegexes = [
  /_VCTA_(\d{1,3})$/i,                            // "VCTA_15" at end of name (2026 format)
  /(\d{1,3})s(?:Eng(?:lish)?|Hin(?:di)?)/i,      // "20sEng", "15sHindi", "10sHin" (2025 format)
  /(\d{1,2})S(?:HIN|ENG)/i,                       // "15SHIN", "10SENG" (2026 format)
  /_(?:ENG|HIN|HINDI|ENGLISH)_(\d{1,2})_/i,      // "_ENG_10_SPOT" (2026 CPH format)
  /(?:HIN|ENG|HINDI|ENGLISH)[^\d]*(\d{1,3})/i,   // "HIN_10", "ENG_15" (generic fallback)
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
            durationSec = parseInt(match[1], 10);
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
