// 작품은 works에 추가하고 각 단계의 사진과 영상은 photos에서 바꿉니다.
window.portfolio = {
  "name": "이지선",
  "intro": "천이 흔들리고 손끝이 잎에 닿을 때, 그 작은 움직임을 소리로 옮깁니다.",
  "about": "관객이 작품을 만지고 지나간 자리에 무엇이 남는지에 관심이 있습니다. 식물에 닿은 손길이 쌓여 화음이 되고, 한 사람이 흔든 천의 소리를 다음 사람이 듣습니다. 이런 순간을 만들기 위해 재료를 연결하는 방식부터 공간 속에서 소리가 움직이는 경로까지 실험합니다.",
  "email": "",
  "resume": [
    [
      "학력",
      "서울예술대학교 디지털아트 졸업"
    ],
    [
      "자격",
      "문화예술교육사 2급"
    ],
    [
      "수상",
      "Dream Big Art Awards 미디어아트 분야 학생부문 기획상"
    ],
    [
      "활동",
      "소리로 × ARKO 예비예술인 지원사업 AX Lab"
    ],
    [
      "워크숍",
      "영공 2026 예술기술융합 창작·교육 워크숍 참여 작가 선정"
    ]
  ],
  "pdf": "assets/Jisun-Lee-Portfolio.pdf",
  "works": [
    {
      "id": "marine-layer",
      "title": "Marine Layer",
      "year": "2026",
      "date": "2026.10.21–10.25",
      "type": "공간음향 설치",
      "summary": "천 사이의 작은 흔들림이 소리가 되어 다음 관객에게 전해집니다.",
      "cover": {
        "src": "assets/ml-main.jpg",
        "alt": "목재 구조물에 그림을 그린 오간자를 겹겹이 매단 전시 공간",
        "caption": "전시 전경",
        "position": "50% 50%"
      },
      "description": "네 사람이 기억하는 집의 풍경을 오간자에 그려 터널에 걸었습니다. 앞사람이 스친 천의 흔들림이 소리가 되어 다음 사람에게 닿습니다. 겹쳐진 그림과 소리 사이를 걷는 관객도 해무의 한 겹이 됩니다.",
      "role": "사운드 제작 및 공간음향 설계, 공동 기획, 센서 제작·설치 참여",
      "specs": [
        [
          "구성",
          "4인 공동 제작"
        ],
        [
          "전시",
          "2026 ARKO 예비예술인 DIVE"
        ],
        [
          "규모",
          "5개 구역 · 알루미늄 봉 15개 · 자이로 센서 5개 · 8채널 음향"
        ],
        [
          "장치",
          "ESP32-C3 SuperMini, 자이로 센서"
        ]
      ],
      "video": "assets/marinelayer.mp4",
      "poster": "assets/ml-video.jpg",
      "process": [
        {
          "title": "다섯 구역의 소리",
          "text": "문이 열리는 소리, 풀벌레 소리, 마루가 삐걱이는 소리처럼 집을 떠올리게 하는 소리를 구역별로 제작했습니다. SPAT Revolution에서 음원이 터널 양옆을 따라 이동하거나 중앙을 가로지르고, 한곳을 맴돌도록 경로를 직접 그리고 속도와 범위를 조절했습니다.",
          "photos": [
            {
              "src": "assets/ml-paths.png",
              "caption": "다섯 음원의 이동 경로",
              "alt": "양쪽 스피커 사이로 길게 이동하는 두 경로와 중앙의 세 순환 경로"
            },
            {
              "src": "assets/ml-speakers.jpg",
              "caption": "터널 외측 스피커 배치",
              "alt": "터널 외측 스피커 배치"
            }
          ]
        },
        {
          "title": "세 개의 봉, 하나의 센서",
          "text": "어느 천을 스쳐도 한 구역의 센서에 움직임이 전달되도록 플라스틱 바늘로 실 한 가닥에 속이 빈 알루미늄 봉 세 개를 일렬로 꿰었습니다. 실 양끝은 목재 상부에 타카로 고정하고, 봉 사이에 보조 실을 걸어 처짐을 줄였습니다.",
          "photos": [
            {
              "src": "assets/ml-frame.jpg",
              "caption": "외부 업체가 제작한 목재 프레임",
              "alt": "외부 업체가 제작한 목재 프레임"
            },
            {
              "src": "assets/ml-clip.jpg",
              "caption": "봉 끝에 고정한 센서와 오간자",
              "alt": "봉 끝에 고정한 센서와 오간자"
            }
          ]
        },
        {
          "title": "센서 모듈 고정하기",
          "text": "영공 소장님의 도움을 받아 ESP32-C3 SuperMini와 자이로 센서의 납땜에 참여했습니다. 팀원과 함께 고정 클립을 시험해 보니 봉과 클립 사이에 틈이 생겼습니다. 봉에 테이프를 여러 겹 감아 클립이 꼭 맞도록 두께를 조절했습니다.",
          "photos": [
            {
              "src": "assets/ml-trial.jpg",
              "caption": "초기 배선 테스트",
              "alt": "초기 배선 테스트"
            },
            {
              "src": "assets/ml-modules.jpg",
              "caption": "아크릴 지지판에 올린 모듈",
              "alt": "아크릴 지지판에 올린 모듈"
            }
          ]
        },
        {
          "title": "오간자 엮기",
          "text": "얇은 천에 아일렛을 달아도 견디는지 확인한 뒤, 아일렛에 실을 꿰어 천을 봉에 매달았습니다. 팀원들과 바닥에 그림을 펼쳐 조합을 고르고 작은 그림은 서로 엮었습니다. 터널 안에서 그림이 겹쳐 보이는 정도에 따라 높이와 간격을 조정했습니다.",
          "photos": [
            {
              "src": "assets/ml-layout.jpg",
              "caption": "설치 전 회화 조합",
              "alt": "설치 전 회화 조합"
            },
            {
              "src": "assets/ml-ties.webp",
              "caption": "아일렛과 실로 이은 작은 그림들",
              "alt": "아일렛과 실로 이은 작은 그림들"
            }
          ]
        },
        {
          "title": "터널 안에서 본 풍경",
          "text": "목재 설치 때 치수 측정과 자재 운반을 도왔습니다. 구조물이 선 뒤 입구에서 주변 전시장이 그대로 보여 양옆에 천을 더 달자고 제안했습니다. 배선은 터널 바깥으로 정리하고 전시 기간에는 개장 전 현장에서 센서 코드를 다시 올렸습니다.",
          "photos": [
            {
              "src": "assets/ml-space.jpg",
              "caption": "천으로 시야를 좁힌 터널 입구",
              "alt": "천으로 시야를 좁힌 터널 입구"
            },
            {
              "src": "assets/ml-setup.jpg",
              "caption": "개장 전 현장 작업",
              "alt": "개장 전 현장 작업"
            }
          ]
        }
      ],
      "accent": {
        "src": "assets/ml-hang.jpg",
        "alt": "겹겹이 걸린 오간자와 그림",
        "caption": "천 사이의 풍경",
        "position": "54% center"
      }
    },
    {
      "id": "plantkenstein",
      "title": "Plantkenstein",
      "year": "2023",
      "date": "2023.03.10–06.29",
      "type": "터치 사운드 설치",
      "summary": "식물을 만지면 소리가 나고, 접촉이 쌓이면 화음이 만들어집니다.",
      "cover": {
        "src": "assets/pk-install.jpg",
        "alt": "전시대에 놓인 식물과 플랑켄슈타인 포스터",
        "caption": "전시 전경",
        "position": "50% 55%"
      },
      "description": "『프랑켄슈타인』의 괴물이 누군가와 교감할 수 있었다면 어땠을까요? 식물에 손을 대면 처음에는 괴물 같은 소리가 납니다. 여러 사람의 손길이 쌓이면 소리가 화음으로 바뀝니다.",
      "role": "공동 기획, Arduino·Max/MSP 공동 구현, 식물 배치 및 설치, QR 연결 페이지 제작",
      "specs": [
        [
          "구성",
          "4인 공동 제작"
        ],
        [
          "전시",
          "2023 디지털아트페스티벌 MULTI-PAIRING"
        ],
        [
          "구성 요소",
          "Arduino UNO, MPR121, 브레드보드, Max/MSP"
        ]
      ],
      "video": "",
      "videoLink": "https://www.youtube.com/watch?v=Y_pvFTvHfPs",
      "process": [
        {
          "title": "종이로 만든 테라리움",
          "text": "전시가 끝난 뒤 버려질 재료를 줄이려고 종이를 골랐습니다. 외부 업체에 크기와 높이를 전달해 테라리움을 제작하고, 팀원들과 다섯 구역에 심을 식물의 조합을 정했습니다.",
          "photos": [
            {
              "src": "assets/pk-sketch.webp",
              "caption": "테라리움 초기 시안",
              "alt": "테라리움 초기 시안"
            },
            {
              "src": "assets/pk-plan.webp",
              "caption": "다섯 구역의 식물 배치 계획",
              "alt": "다섯 구역의 식물 배치 계획"
            }
          ]
        },
        {
          "title": "다섯 구역의 흙 분리하기",
          "text": "종이가 젖지 않도록 비닐을 깔았습니다. 센서 간 간섭을 줄이기 위해 구역마다 비닐을 따로 씌워 흙이 서로 닿지 않게 했습니다. 식물과 자갈을 직접 배치하고 흙에 전선을 꽂았습니다. 전시대 아래에는 센서와 배선, 노트북을 두었습니다.",
          "photos": [
            {
              "src": "assets/pk-lining.webp",
              "caption": "구역별 비닐 안감 설치",
              "alt": "구역별 비닐 안감 설치"
            },
            {
              "src": "assets/pk-soil.webp",
              "caption": "흙을 채우고 식물을 심는 과정",
              "alt": "흙을 채우고 식물을 심는 과정"
            }
          ]
        },
        {
          "title": "작은 화분에서 시작한 실험",
          "text": "팀원들과 MPR121 라이브러리를 찾아 Arduino 코드를 작성했습니다. 브레드보드에 연결한 작은 화분에서 손이 닿을 때와 떨어질 때의 값을 기록해 감지 기준을 조정하고, 여러 식물을 배치한 뒤 다시 반응을 확인했습니다.",
          "photos": [
            {
              "src": "assets/pk-trial.jpg",
              "caption": "작은 화분의 접촉 테스트",
              "alt": "작은 화분의 접촉 테스트",
              "clip": "assets/pk-trial.mp4"
            },
            {
              "src": "assets/pk-test.jpg",
              "caption": "여러 식물의 반응 확인",
              "alt": "여러 식물의 반응 확인",
              "clip": "assets/pk-test.mp4"
            }
          ]
        },
        {
          "title": "손길이 쌓여 화음이 될 때",
          "text": "무료 음원 라이브러리에서 구역마다 다른 소리를 골랐습니다. Max/MSP에서 접촉 횟수를 세어 약 20회가 되면 화음이 들리도록 설정하고 현장에서 횟수를 조정했습니다. 팀원이 만든 영상은 제가 GitHub에 만든 페이지에 올려 QR 코드로 연결했습니다.",
          "photos": [
            {
              "src": "assets/pk-arduino.jpg",
              "caption": "Arduino 센서 코드",
              "alt": "Arduino 센서 코드"
            },
            {
              "src": "assets/pk-max.jpg",
              "caption": "구역별 사운드를 연결한 Max 패치",
              "alt": "구역별 사운드를 연결한 Max 패치"
            }
          ]
        },
        {
          "title": "살아 있는 재료와 전시하기",
          "text": "전시 중에는 흙의 수분을 유지하기 위해 물을 뿌리고 식물의 상태를 살피며 체험 사이에 쉬는 시간을 두었습니다. 전시를 마친 뒤에는 계속 돌봐 줄 사람들에게 식물을 나눠 주었습니다.",
          "photos": [
            {
              "src": "assets/pk-plant.jpg",
              "caption": "식물과 자갈 사이로 나눈 구역",
              "alt": "식물과 자갈 사이로 나눈 구역"
            }
          ]
        }
      ],
      "accent": {
        "src": "assets/pk-stones.webp",
        "caption": "테라리움 제작 중",
        "alt": "테라리움 제작 중"
      }
    }
  ]
};
