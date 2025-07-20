
<div align="right">
  <details>
    <summary >🌐 Language</summary>
    <div>
      <div align="center">
        <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=en">English</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=zh-CN">简体中文</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=zh-TW">繁體中文</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=ja">日本語</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=ko">한국어</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=hi">हिन्दी</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=th">ไทย</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=fr">Français</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=de">Deutsch</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=es">Español</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=it">Italiano</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=ru">Русский</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=pt">Português</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=nl">Nederlands</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=pl">Polski</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=ar">العربية</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=fa">فارسی</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=tr">Türkçe</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=vi">Tiếng Việt</a>
        | <a href="https://openaitx.github.io/view.html?user=pea1bee&project=hotstar-ipl-ad-mute&lang=id">Bahasa Indonesia</a>
      </div>
    </div>
  </details>
</div>

![HOTSTAR IPL AD Muter](chrome/128.png?raw=true) 
# Hotstar Ad Muter

This tiny browser extension auto mutes certain ads in live sport streams on Hotstar like IPL by intercepting Hotstar's ad tracking pixels. It also dynamically determines how long to mute by guessing the duration of the ad from the ad identifier.

Provides respite to your ears by muting the following ads out of the box: **Parle Marie, Vimal Elaichi, Kamla Pasand, My11 Circle, Poker Baazi, Policy Bazaar**.

Note: I made this browser add-on for personal use and may add or remove ads to mute in the future from the current ad mute list. Please feel free to fork the repo to add your own customizations or read the customize section to add your own custom ad mute lists. 

---

## Installation 

 **Clone** this repository to your computer 

   ```bash
   git clone https://github.com/pea1bee/hotstar-ipl-ad-mute
   ```
   
   (alternatively, you can download the zip here: https://github.com/pea1bee/hotstar-ipl-ad-mute/archive/refs/heads/main.zip)

## Google Chrome installation

1. **Open Chrome**, and go to `chrome://extensions/`
2. **Enable Developer Mode** in the top-right corner (if not already enabled)
3. Click on **"Load unpacked"**
4. Select `chrome` folder inside `hotstar-ipl-ad-mute` folder
5. Enjoy muted ads during live sport streams!

Note: For other Chromium-based browsers like **Microsoft Edge** or **Brave**, follow the same steps. Just change the url to `edge://extensions/` or `brave://extensions/`

## Mozilla Firefox installation
1. **Open Firefox**, and go to `about:debugging` 
2. Click **This Firefox**
3. Click **Load Temporary Add-on**
4. Select `manifest.json` file inside `hotstar-ipl-ad-mute/firefox` folder
5. Enjoy muted ads during live sport streams!

Note: The extension installs and remains installed until you remove it or restart Firefox.

---

## Customize


### Mute all Ads 
You can set the `MUTE_ALL_ADS` variable in `background.js` to `true` to mute all the ads.

### Mute by AD IDs
You can customize which ads are muted by modifying the `targetAdIds` array in `background.js`.  
To add a new ad keyword:

```js
const targetAdIds = [
  "PARLE_MARIE",
  "KAMLA_PASAND",
  "DREAM11",
  // Add your own here
];
```

### Steps to find ad identifiers (Google Chrome):
1. **Open Chrome**, and go to the Extensions page `chrome://extensions/`
2. Find and select `Hotstar IPL Ad Muter` extension. Click on "Details"
3. Click on the section labeled "Inspect views"
4. **During the IPL livestream**, look for the console log `Ad detected:` followed by the `adName`
5. Add full or unique parts ad identifiers you want to mute to the `targetAdIds` array in `background.js`

Alternatively, you can also open your browser dev tools and look for URLs that begin with `https://bifrost-api.hotstar.com/v1/events/track/ct_impression` in the **Network tab** during a live sport stream and get the ad identifier from the `adName` query parameter.

---


## Caveats
- Sometimes broadcasters try to squeeze in one more ad before the next over begins. If the ad gets cut short abruptly, the live action may stay muted for a few extra seconds before the extension unmutes the tab
- This extension may break if Hotstar change their current tracking pixel URLs or change the format or keywords used in their ad identifiers

## License

MIT © 2025
