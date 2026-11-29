import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * The steps stay app-neutral on purpose: the NovaStar IPTV team tells each customer
 * which login type applies (Xtream Codes, M3U playlist or MAG portal) and which
 * player currently runs best on their hardware.
 */

const loginStep = {
  title: 'Enter your NovaStar IPTV login',
  body: 'Pick the [login type](/support/getting-started/#what-you-receive) that matches the details we sent: Xtream Codes (server URL, username and password) or an M3U playlist link. Type each field carefully. Everything is case-sensitive, and an extra space after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let the first load finish, then pin favourites',
  body: 'The first time you sign in, the app downloads the complete channel list and the TV guide, which may take a minute or two. When it is ready, open a group, play a channel and add the ones you watch most to your favourites so they stay at the top.',
};

const sharedRequirements = [
  'An active NovaStar IPTV plan or free trial, plus the login details we sent you on WhatsApp',
  'A reliable internet connection (for a TV, a network cable is better than Wi-Fi)',
  'Enough free storage on the device for one player app',
];

const sharedFixes = [
  {
    q: 'The app will not accept my login',
    a: 'Type the details by hand instead of pasting. Check capital letters, the number 0 against the letter O, and that the server URL begins with “http://” and ends with its port number. Still refused? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or keep buffering',
    a: 'Restart the device and the router, use a cable if possible and pause large downloads on the same network. Make sure you are inside the screen limit of [your plan](/pricing/). The [buffering guide](/blog/stop-iptv-buffering/) covers every step in order.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data can take a few minutes to arrive after the first sign-in. If it stays empty, look for “Update EPG” or “Refresh guide” in the app settings. The [empty-guide fixes](/support/troubleshooting/#empty-guide) in the help centre add further steps.',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick gets almost any HDMI television ready for NovaStar IPTV. You install one player from the Amazon Appstore, enter your [login](/support/getting-started/#what-you-receive) a single time, and the channels are waiting whenever the TV comes on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition television signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'From the Fire TV home screen, go to Find and choose Search. Or hold the microphone button and say the name of the player our team recommended.' },
      { title: 'Install the player', body: 'Open the app page, select Get or Download and wait for the button to change to Open. Unsure which player to choose? [Ask us](/contact/) before you install.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or shuts itself down', a: 'Go to Settings → Applications → Manage Installed Applications, pick the player, then Clear cache and Force stop. Then reboot the stick via Settings → My Fire TV → Restart. A stick that is almost full is the usual culprit, so uninstall apps you no longer use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install their players straight from Google Play. Once signed in, NovaStar IPTV behaves like a built-in app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and select Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team suggested, or one named on the [getting started page](/support/getting-started/), select Install and then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app never gets past its loading screen', a: 'Open Settings → Apps, choose the player and clear its cache and storage. Restart from Settings → System → Restart, then sign in once more.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen, and its app store carries several IPTV players. Some take your NovaStar IPTV login on the TV itself; others display a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) take almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) connected to the internet and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, move to Apps and use the magnifying glass to look for the player our team named.' },
      { title: 'Install and launch it', body: 'Select Install, then Open. If the app shows a device ID or MAC address rather than a login screen, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps that use a device code, visit the player’s website on a phone or laptop, enter the code and add your NovaStar IPTV M3U link or Xtream details there. Other apps take the login on the TV directly. You can also send the code to the [NovaStar IPTV team](/contact/) for a second check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for an alternative that runs on your set, or plug a [Firestick](/installation/firestick/) into a spare HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG sets run webOS, with the LG Content Store as their app shop. Install a player from there and NovaStar IPTV plays on the TV with no additional box. The steps are very close to those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and start the LG Content Store, which some models simply call Apps.' },
      { title: 'Install the player', body: 'Search for the player we recommended, choose Install and start it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your NovaStar IPTV playlist. Otherwise, type your login directly on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture settings and use a network cable where possible. The [buffering guide](/blog/stop-iptv-buffering/) explains why a wired link is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, NovaStar IPTV runs in an App Store player controlled with the Siri Remote, one of the tidiest living-room setups there is. Every other device has its guide on the [setup guides page](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K running a current tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen, start the App Store and select Search.' },
      { title: 'Install the player', body: 'Find the player we recommended, select Get and open it when the download is complete.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app stopped opening after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings → System → Restart. If it still fails, remove and reinstall the app, and [tell us](/contact/) if the problem comes back.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes do without apps. They load NovaStar IPTV from a portal that identifies the box by its MAC address. We link your box to your plan and send a [portal address](/support/getting-started/#what-you-receive) to enter in the settings.',
    requirements: ['A MAG box connected to your TV and to the internet', 'The MAC address printed on the label under the box (it normally starts with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Share the MAC address from the label with NovaStar IPTV [on WhatsApp](/contact/). We link it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “NovaStar IPTV”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The NovaStar IPTV channel list loads during start-up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Check the MAC address you sent against the label, character by character, look for typos in the portal URL and restart. The [login types article](/support/getting-started/#what-you-receive) explains how portal logins work.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, NovaStar IPTV goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel room abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad running a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'In the App Store, look up the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: put it on the TV', body: 'Most players support AirPlay. Tap the AirPlay button in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Playback stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV consumes quite a lot, so the [buffering guide](/blog/stop-iptv-buffering/) includes ways to cut it down.' },
    ],
  },
  android: {
    intro: 'Google Play has a wide choice of IPTV players for Android phones and tablets, so NovaStar IPTV can come with you anywhere you have a [stable connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Install a player', body: 'In Google Play, look up the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast button while a channel plays to send it to your television.' },
    ],
    troubleshooting: [
      { q: 'The stream stops when the screen turns off', a: 'Go to Settings → Apps → your player → Battery and allow unrestricted background use.' },
    ],
  },
  windows: {
    intro: 'A Windows PC can play NovaStar IPTV through a Microsoft Store IPTV player, or by opening your playlist in a media player like VLC. The [Mac guide](/installation/mac/) follows almost identical steps.',
    requirements: ['A computer running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Get the IPTV player we recommended from the Microsoft Store, or download VLC from the official VLC website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, go to Media → Open Network Stream, paste your [M3U link](/support/getting-started/#what-you-receive) and select Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to show every channel. A purpose-built IPTV player also gives you groups, favourites and the programme guide.' },
    ],
    troubleshooting: [
      { q: 'VLC only plays a single channel', a: 'Open View → Playlist (Ctrl + L) to see every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch NovaStar IPTV in a native player from the Mac App Store or open the playlist in VLC, exactly as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac running a recent macOS'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your NovaStar IPTV login. In VLC, go to File → Open Network, paste your [M3U link](/support/getting-started/#what-you-receive) and select Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Purpose-built players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'An app downloaded outside the App Store may first need to be allowed in System Settings → Privacy & Security. Download only from the App Store or the developer’s official site, and [ask us](/contact/) when in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Player apps change frequently, so the [NovaStar IPTV team](/contact/) recommends one that runs well on your exact model right now. Ask on WhatsApp any time.',
        },
        {
          q: `Can one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream at the same moment depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
