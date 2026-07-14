var APP_DATA = {
  "scenes": [
    {
      "id": "0-gf-living",
      "name": "GF Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5477075067338628,
          "pitch": 0.28185001105152097,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": -1.5071465273373867,
          "pitch": 0.28998451466985564,
          "rotation": 0,
          "target": "4-courtyard"
        },
        {
          "yaw": -1.2507166066532918,
          "pitch": 0.1731347046387377,
          "rotation": 0,
          "target": "6-study"
        },
        {
          "yaw": -2.2445201051917394,
          "pitch": -0.2156011882236406,
          "rotation": 0,
          "target": "8-ff-lounge"
        },
        {
          "yaw": -2.3691841973034933,
          "pitch": 0.278078790606326,
          "rotation": 4.71238898038469,
          "target": "1-gf-master-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-gf-master-bedroom",
      "name": "GF Master Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.3707897100656758,
        "pitch": -0.0018251896596996886,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 1.8770861156851684,
          "pitch": 0.22947109382716668,
          "rotation": 0,
          "target": "0-gf-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-dining",
      "name": "Dining",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.5546649613905004,
          "pitch": 0.30194093468761096,
          "rotation": 0,
          "target": "0-gf-living"
        },
        {
          "yaw": -3.0677647029843342,
          "pitch": 0.5132081471729713,
          "rotation": 0,
          "target": "3-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-kitchen",
      "name": "Kitchen",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.001731853899990199,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 2.865872970300833,
          "pitch": 0.515811762751218,
          "rotation": 0,
          "target": "2-dining"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-courtyard",
      "name": "Courtyard",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.8316066238606918,
          "pitch": 0.18630737017648258,
          "rotation": 4.71238898038469,
          "target": "5-gf-rear-bedroom"
        },
        {
          "yaw": 0.6661999238184162,
          "pitch": 0.20817687967915077,
          "rotation": 7.853981633974483,
          "target": "6-study"
        },
        {
          "yaw": 2.301718164991378,
          "pitch": 0.16106274821584776,
          "rotation": 0,
          "target": "2-dining"
        },
        {
          "yaw": 3.1105115050470733,
          "pitch": 0.25702995506478565,
          "rotation": 0,
          "target": "0-gf-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-gf-rear-bedroom",
      "name": "GF Rear Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 2.341203005958519,
          "pitch": 0.3652700964352711,
          "rotation": 0.7853981633974483,
          "target": "4-courtyard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-study",
      "name": "Study",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -3.1324564864946574,
        "pitch": 0.13847806304066168,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 1.8317819638113875,
          "pitch": 0.15516041997778274,
          "rotation": 0,
          "target": "4-courtyard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-ff-living",
      "name": "FF Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": -0.9053790382711036,
          "pitch": 0.3995209462656817,
          "rotation": 0,
          "target": "8-ff-lounge"
        },
        {
          "yaw": -1.765733362727902,
          "pitch": 0.9735958728969649,
          "rotation": 3.141592653589793,
          "target": "0-gf-living"
        },
        {
          "yaw": -0.6975192311594309,
          "pitch": 0.20548364873097213,
          "rotation": 0,
          "target": "10-entertainment-room"
        },
        {
          "yaw": -2.3127445846205177,
          "pitch": 0.31873528177489874,
          "rotation": 0,
          "target": "9-ff-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-ff-lounge",
      "name": "FF Lounge",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.0861129083267986,
          "pitch": 0.353961639369345,
          "rotation": 0,
          "target": "7-ff-living"
        },
        {
          "yaw": 0.21135343874740897,
          "pitch": 0.2595227583562334,
          "rotation": 0,
          "target": "10-entertainment-room"
        },
        {
          "yaw": 2.541818179865329,
          "pitch": 0.29644124069771394,
          "rotation": 4.71238898038469,
          "target": "9-ff-bedroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-ff-bedroom",
      "name": "FF Bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.0823472918463093,
          "pitch": 0.3323156069131574,
          "rotation": 0,
          "target": "8-ff-lounge"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-entertainment-room",
      "name": "Entertainment Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 2.3446843137565008,
          "pitch": 0.4023247665295706,
          "rotation": 0,
          "target": "8-ff-lounge"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Mylaudi Residence False ceiling",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
