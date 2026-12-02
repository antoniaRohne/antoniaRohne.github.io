// All portfolio content lives here. To add a playable, add an entry to a game's
// "playables" list. Fields:
//   title       – short name shown under the thumbnail
//   file        – path to the playable HTML
//   thumb       – 9:16 screenshot (optional, falls back to the game icon)
//   description – one line about the mechanic (optional)
//   badge       – short KPI highlight, e.g. "6+ months live · Top creative" (optional)

window.PORTFOLIO = {
  games: [
    {
      id: "imt",
      name: "Idle Miner Tycoon",
      studio: "Kolibri Games",
      icon: "playables/Icons/IMT.webp",
      tags: ["Idle", "2D / 2.5D"],
      playables: [
        {
          title: "Conveyor Belt Core Loop",
          file: "playables/IMT_P-CID-47_P-SUB-170_P-AN-AR_CoreLoopConveyorBeltOneStep_unityads.html",
          thumb: "playables/screenshots/IMT-1.webp",
          description: "",
          badge: ""
        },
        {
          title: "Upgrade & Sell",
          file: "playables/IMT_P-CID-93_P-SUB-1_P-AN-AR_2.5UpgradeAndSell_unityads.html",
          thumb: "playables/screenshots/IMT-2.webp",
          description: "",
          badge: ""
        },
        {
          title: "Arcade Story Auto Unlock",
          file: "playables/IMT_P-CID-95_P-SUB-54_P-AN-AR_ArcadeStoryAutoUnlock_unityads.html",
          thumb: "playables/screenshots/IMT-3.webp",
          description: "",
          badge: ""
        }
      ]
    },
    {
      id: "ibt",
      name: "Idle Bank Tycoon",
      studio: "Kolibri Games",
      icon: "playables/Icons/IBT.webp",
      tags: ["Idle", "3D"],
      playables: [
        {
          title: "Arcade Last Unlock",
          file: "playables/IBT_P-CID-12_P-SUB-4_P-AN-AR_ArcadeLastUnlockRedirect_unityads.html",
          thumb: "playables/screenshots/IBT-1.webp",
          description: "",
          badge: ""
        },
        {
          title: "Customer Service Intro",
          file: "playables/IBT_P-CID-4_P-SUB-7_CustomerServiceIntro_unityads.html",
          thumb: "playables/screenshots/IBT-2.webp",
          description: "",
          badge: ""
        }
      ]
    },
    {
      id: "iat",
      name: "Idle Airport Tycoon",
      studio: "Kolibri Games",
      icon: "playables/screenshots/IAT-1.webp",
      tags: ["Idle", "3D"],
      playables: [
        {
          title: "Airport Security",
          file: "playables/IAT_P-CID-33_P-SUB-1_P-AN-AR_AirportSecurity_unityads.html",
          thumb: "playables/screenshots/IAT-1.webp",
          description: "",
          badge: ""
        }
      ]
    },
    {
      id: "iss",
      name: "Idle Space Station",
      studio: "Kolibri Games",
      icon: "playables/screenshots/ISS-1.webp",
      tags: ["Idle", "Arcade"],
      playables: [
        {
          title: "Arcade Station Mining",
          file: "playables/ISS_P-CID-34_P-SUB-1_P-AN-AR_ArcadeStationMining_unityads.html",
          thumb: "playables/screenshots/ISS-1.webp",
          description: "",
          badge: ""
        }
      ]
    }
  ],

  // Games worked on without a playable on this page
  furtherGames: [
    { name: "Idle Firefighter Tycoon", icon: "playables/Icons/IFF.webp" },
    { name: "Idle Junkyard Tycoon", icon: "playables/Icons/IJT.webp" },
    { name: "Heroes vs Hordes", icon: "playables/Icons/HvH.webp" },
    { name: "Baseball Hits 26", icon: "playables/Icons/BH.webp" }
  ]
};
