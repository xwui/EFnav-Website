// 首页固定显示论文、Code、Video 和 BibTeX，未填写时显示 Soon。Models 为可选入口。
// 修改完成后保存为 UTF-8，刷新 index.html 查看。
window.project = {
  title: "EFnav: Asynchronous RGB–Event Fusion for Reactive Quadrupedal Navigation",
  authors: "",
  affiliation: "",
  venue: "",
  arxiv: "",     // https://arxiv.org/abs/…，填入后只显示 arXiv，隐藏 Paper
  paper: "",     // HTTPS 链接或同目录 paper.pdf
  code: "https://github.com/xwui/EFnav",      // GitHub 仓库地址
  models: "",    // GitHub Releases 地址
  video: "https://youtu.be/74EGLmV7VwQ",
  // MP4 paths relative to index.html, e.g. "videos/sim-static.mp4".
  experiments: [
    {title:"Real-World Experiments", rows:[
      [["Static Obstacles",""],["Dynamic Obstacles",""]],
      [["Indoor Navigation",""],["Outdoor Navigation",""]],
      [["Normal Light",""],["Low Light",""]]
    ]},
    {title:"Simulation Experiments", rows:[
      [["Static Obstacles",""],["Dynamic Obstacles",""]]
    ]},
    {title:"Ablation Study", rows:[
      [["RGB-only",""],["Event-only",""],["EFnav (Ours)",""]]
    ]}
  ],
  abstract: "Autonomous navigation in complex dynamic environments requires robots to perceive the spatial structure of their surroundings while promptly capturing changes in environmental motion. However, conventional frame-based vision is limited by its image acquisition rate, making it difficult to capture rapid changes in the environment. It is also susceptible to visual degradation under challenging lighting conditions, thereby limiting the navigation capabilities of robots in dynamic environments. To address these limitations, we propose EFnav, an end-to-end reactive navigation method that integrates RGB and event-based vision. EFnav exploits the complementary scene appearance information from RGB images and high-frequency change information from event-based vision through an asynchronous multimodal temporal fusion strategy. Specifically, historical observation sequences are constructed based on the actual update times of each modality. Non-uniform temporal sampling and observation age encoding are employed to balance the temporal resolution of recent observations with the temporal coverage of historical information, enabling joint modeling of visual features across modalities and time steps. The entire navigation policy is trained end-to-end using reinforcement learning and combines multimodal visual observation histories with the robot\u2019s current navigation state to generate navigation velocity commands at 50 Hz. Simulation results demonstrate that EFnav achieves better navigation performance and visual robustness in complex dynamic environments than existing baseline methods. Real-world experiments further verify the feasibility of deploying the proposed method in practice.",
  figure: "pic1.svg",
  figurePdf: "pic1.pdf",
  results: "",  // 例如 results.png
  resultsCaption: "",
  bibtex: ``
};

window.project.experiments=[
  {
    "title": "Navigation in Static Environments",
    "rows": [
      [
        [
          "Indoor Obstacles",
          "videos/01.mp4"
        ],
        [
          "Thin Poles and Furniture",
          "videos/03.mp4"
        ]
      ],
      [
        [
          "Outdoor Pathway",
          "videos/04.mp4"
        ],
        [
          "Outdoor Obstacles I",
          "videos/05.mp4"
        ]
      ],
      [
        [
          "Outdoor Obstacles II",
          "videos/06.mp4"
        ],
        [
          "Open-Space Navigation",
          "videos/26.mp4",
          1.5
        ]
      ]
    ]
  },
  {
    "title": "Dynamic Obstacle Avoidance",
    "rows": [
      [
        [
          "Indoor Pedestrians",
          "videos/07.mp4",
          1.5
        ],
        [
          "Outdoor Pedestrians",
          "videos/08.mp4",
          1.5
        ]
      ],
      [
        [
          "Mixed Obstacles",
          "videos/09.mp4",
          1.5
        ],
        [
          "Moving Cart",
          "videos/10.mp4",
          1.5
        ]
      ],
      [
        [
          "Approaching Pedestrian",
          "videos/11.mp4"
        ],
        [
          "Pedestrian Interaction",
          "videos/29.mp4"
        ]
      ]
    ]
  },
  {
    "title": "Navigation under Varying Illumination",
    "rows": [
      [
        [
          "Dim Lighting",
          "videos/13.mp4"
        ],
        [
          "Lighting Transitions",
          "videos/14.mp4",
          1.5
        ]
      ],
      [
        [
          "Low-Light Obstacle Avoidance I",
          "videos/15.mp4"
        ],
        [
          "Low-Light Obstacle Avoidance II",
          "videos/16.mp4"
        ]
      ],
      [
        [
          "Low-Light Turning and Avoidance I",
          "videos/17.mp4"
        ],
        [
          "Low-Light Turning and Avoidance II",
          "videos/18.mp4"
        ]
      ]
    ]
  },
  {
    "title": "Onboard Perception and Navigation",
    "rows": [
      [
        [
          "Indoor Mixed Obstacles",
          "videos/19.mp4"
        ],
        [
          "Outdoor Navigation",
          "videos/20.mp4"
        ]
      ],
      [
        [
          "Outdoor Pedestrian Avoidance",
          "videos/21.mp4"
        ],
        [
          "Low-Light Navigation",
          "videos/22.mp4"
        ]
      ],
      [
        [
          "Indoor Pedestrian Avoidance",
          "videos/23.mp4"
        ],
        [
          "Low-Light Obstacle Avoidance",
          "videos/24.mp4"
        ]
      ]
    ]
  },
  {
    "title": "Simulation Experiments",
    "rowTitles": [
      "30 Static and 40 Moving Obstacles",
      "80 Static Obstacles"
    ],
    "rows": [
      [
        [
          "Overview",
          "videos/sim-final-overview.mp4",
          1
        ],
        [
          "Robot-Following View",
          "videos/sim-final-follow.mp4",
          1
        ]
      ],
      [
        [
          "Overview",
          "videos/sim-static-overview.mp4",
          1
        ],
        [
          "Robot-Following View",
          "videos/sim-static-follow.mp4",
          1
        ]
      ]
    ]
  }
];
