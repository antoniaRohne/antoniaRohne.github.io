// All portfolio content lives here. To add a playable, add an entry to a game's
// "playables" list. Fields:
//   title       – short name shown under the thumbnail
//   file        – path to the playable HTML
//   thumb       – 9:16 screenshot (optional, falls back to the game icon)
//   description – one line about the mechanic (optional)
//   badge       – short KPI highlight, e.g. "6+ months live · Top creative" (optional)
// furtherGames: { name, icon, prototype } – prototype: true shows a greyed icon with a "Prototype" ribbon

window.PORTFOLIO = {
  "games": [
    {
      "id": "twda",
      "name": "Walking Dead: Aftermath",
      "studio": "Swift Games",
      "icon": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/03/4c/da/034cdabb-3ee1-a374-c2c6-e01b95fcab41/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
      "iconFallback": "playables/Icons/TWDA.webp",
      "tags": [
        "Survival",
        "3D"
      ],
      "playables": [
        {
          "title": "Character Swipe 3D",
          "file": "playables/TWDA_P-CID-8-1_Swipe3D_Antonia_Applovin.html",
          "thumb": "playables/screenshots/TWDA-5.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Core Loop – City Level",
          "file": "playables/TWDA_P-CID-5-4_CoreChoice_Daryl_Antonia_Applovin.html",
          "thumb": "playables/screenshots/TWDA-1.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Core Loop – Farm Level",
          "file": "playables/TWDA_P-CID-3-6_CoreNew_FarmLevelAmount_Antonia_Applovin.html",
          "thumb": "playables/screenshots/TWDA-4.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Camp Under Siege",
          "file": "playables/TWDA_P-CID-12-5_CampUnderSiege_OrbitAxe_Antonia_Applovin.html",
          "thumb": "playables/screenshots/TWDA-2.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Ammo Shortage",
          "file": "playables/TWDA_P-CID-13-5_AmmoShortage_Simple_Antonia_Applovin.html",
          "thumb": "playables/screenshots/TWDA-3.webp",
          "description": "",
          "badge": ""
        }
      ]
    },
    {
      "id": "bh",
      "name": "Baseball Hits 26",
      "studio": "Swift Games",
      "icon": "playables/Icons/BH.webp",
      "tags": [
        "Sports",
        "3D"
      ],
      "playables": [
        {
          "title": "Underdog Comeback",
          "file": "playables/BH_P-CID-18-1_Underdog_Antonia_Applovin.html",
          "thumb": "playables/screenshots/BH-1.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Cal Raleigh Batting",
          "file": "playables/BH_P-CID-5-6_CalRaleighBatting_BaseSingle_Antonia_Applovin.html",
          "thumb": "playables/screenshots/BH-3.webp",
          "description": "",
          "badge": ""
        }
      ]
    },
    {
      "id": "hvh",
      "name": "Heroes vs Hordes",
      "studio": "Swift Games",
      "icon": "playables/Icons/HvH.webp",
      "tags": [
        "Survival",
        "Arcade",
        "3D"
      ],
      "playables": [
        {
          "title": "Base Danger",
          "file": "playables/HvH_P-CID-77-2_BaseDanger3D_Base_Antonia_unityads.html",
          "thumb": "playables/screenshots/HvH-1.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Arcade Sell",
          "file": "playables/HvH_P-CID-75-8_ArcadeSell3D_FarmReskin_Antonia_unityads.html",
          "thumb": "playables/screenshots/HvH-3.webp",
          "description": "",
          "badge": ""
        }
      ]
    },
    {
      "id": "imt",
      "name": "Idle Miner Tycoon",
      "studio": "Kolibri Games",
      "icon": "playables/Icons/IMT.webp",
      "tags": [
        "Idle",
        "2D / 2.5D"
      ],
      "playables": [
        {
          "title": "Core Loop",
          "file": "playables/IMT_P-CID-47_P-SUB-170_P-AN-AR_CoreLoopConveyorBeltOneStep_unityads.html",
          "thumb": "playables/screenshots/IMT-1.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Upgrade & Sell",
          "file": "playables/IMT_P-CID-93_P-SUB-1_P-AN-AR_2.5UpgradeAndSell_unityads.html",
          "thumb": "playables/screenshots/IMT-2.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Arcade Story",
          "file": "playables/IMT_P-CID-95_P-SUB-54_P-AN-AR_ArcadeStoryAutoUnlock_unityads.html",
          "thumb": "playables/screenshots/IMT-3.webp",
          "description": "",
          "badge": ""
        }
      ]
    },
    {
      "id": "ibt",
      "name": "Idle Bank Tycoon",
      "studio": "Kolibri Games",
      "icon": "playables/Icons/IBT.webp",
      "tags": [
        "Idle",
        "3D"
      ],
      "playables": [
        {
          "title": "Arcade",
          "file": "playables/IBT_P-CID-12_P-SUB-4_P-AN-AR_ArcadeLastUnlockRedirect_unityads.html",
          "thumb": "playables/screenshots/IBT-1.webp",
          "description": "",
          "badge": ""
        },
        {
          "title": "Customer Service Intro",
          "file": "playables/IBT_P-CID-4_P-SUB-7_CustomerServiceIntro_unityads.html",
          "thumb": "playables/screenshots/IBT-2.webp",
          "description": "",
          "badge": ""
        }
      ]
    }
  ],
  "furtherGames": [
    {
      "name": "Idle Firefighter Tycoon",
      "icon": "playables/Icons/IFF.webp"
    },
    {
      "name": "Idle Junkyard Tycoon",
      "icon": "playables/Icons/IJT.webp"
    },
    {
      "name": "Idle Airport Tycoon",
      "icon": "playables/Icons/IAT.webp",
      "prototype": true
    },
    {
      "name": "Idle Space Station",
      "icon": "playables/Icons/ISS.webp",
      "prototype": true
    }
  ]
};
