window.PORTFOLIO_PROJECTS = [
  {
    id: "road-safety-cv",
    title: "AI-Assisted Road Safety Auditing",
    category: "ai",
    categoryLabel: "AI / Computer Vision",
    subtitle: "IIT Hyderabad Research Internship • Monocular 4K Video Pipeline",
    summary:
      "End-to-end Computer Vision system that extracts traffic-sign bottom clearances, lane widths, and road-curve radii from monocular 4K dashcam video.",
    highlights: [
      "Camera intrinsic calibration, lens undistortion, and Bird's-Eye View (BEV) homography for metric road-plane geometry.",
      "YOLO11m-seg road-asset segmentation paired with BoT-SORT tracking for persistent traffic-sign IDs across frames.",
      "Depth Anything V2 metric depth estimation fused with dynamic horizon tracking and pinhole ray geometry for sign clearance.",
      "SAM 3 prompted segmentation for automated longitudinal scale calibration and quadratic curve fitting for IRC safety checks."
    ],
    stack: ["Python", "PyTorch", "OpenCV", "YOLO11m-seg", "BoT-SORT", "Depth Anything V2", "SAM 3"],
    images: [
      {
        src: "images/iith-cv/integrated_cv_output.png",
        caption: "Integrated Computer Vision output: dynamic horizon, tracked sign clearances, lane widths, and curvature check."
      },
      {
        src: "images/iith-cv/yolo11_segmentation.png",
        caption: "Road-asset detection and instance segmentation overlays across lane markings, barriers, and signs."
      },
      {
        src: "images/iith-cv/depth_estimation_2.png",
        caption: "Dense monocular depth visualization using Depth Anything V2."
      },
      {
        src: "images/iith-cv/bev_transform_curve.png",
        caption: "Bird's-Eye View (BEV) homography transform for horizontal curve geometry."
      },
      {
        src: "images/iith-cv/bev_transform_multilane.png",
        caption: "Multilane BEV transform for lateral marking-gap measurement."
      }
    ],
    githubUrl: null,
    liveUrl: null
  },
  {
    id: "edurag",
    title: "EduRAG — AI Teaching Assistant",
    category: "ai",
    categoryLabel: "AI / Generative AI",
    subtitle: "Multimodal Video Retrieval-Augmented Generation",
    summary:
      "Local RAG pipeline that transcribes course videos into 7,252 timestamped chunks and answers student questions with grounded video and timestamp citations.",
    highlights: [
      "Extracted audio with FFmpeg and transcribed 18 video lessons into 7,252 timestamped JSON chunks using Whisper.",
      "Generated batched BGE-M3 vector embeddings and implemented top-5 cosine-similarity semantic retrieval.",
      "Integrated Llama 3.2 via Ollama in a Python CLI to return grounded answers with exact video and timestamp references."
    ],
    stack: ["Python", "Whisper", "BGE-M3", "Ollama", "Llama 3.2", "Scikit-learn", "FFmpeg"],
    images: [
      {
        src: "images/projects/edurag.jpg",
        caption: "EduRAG architecture — 5-stage local video RAG pipeline with timestamped citations."
      }
    ],
    githubUrl: "https://github.com/SnehalChaithanya-07/EduRAG-AI-Teaching-Assistant",
    liveUrl: null
  },
  {
    id: "telecom-churn",
    title: "Telecom Customer Churn Prediction",
    category: "ai",
    categoryLabel: "AI / Machine Learning",
    subtitle: "Behavioral Feature Engineering & Grouped Cross-Validation",
    summary:
      "End-to-end churn prediction pipeline on 3,150 telecom records comparing Logistic Regression, Random Forest, and XGBoost with 5-fold grouped CV.",
    highlights: [
      "Engineered four behavioral features and unified preprocessing, training, and batch inference into one pipeline.",
      "Benchmarked Logistic Regression, Random Forest, and XGBoost using 5-fold grouped cross-validation (0.9273 mean AP).",
      "Achieved 92.77% recall, 73.33% precision, 0.8191 F1, and 0.9827 ROC-AUC on the held-out test set."
    ],
    stack: ["Python", "Pandas", "XGBoost", "Scikit-learn", "Feature Engineering"],
    images: [
      {
        src: "images/projects/telecom-churn.jpg",
        caption: "Telecom Churn model evaluation — ROC-AUC (0.9827), model comparison, and 5-fold grouped CV metrics."
      }
    ],
    githubUrl: null,
    liveUrl: null
  },
  {
    id: "wanderlust",
    title: "WanderLust — Rental Marketplace",
    category: "web",
    categoryLabel: "Full-Stack SDE",
    subtitle: "MVC Web App • Node.js, Express, MongoDB & Cloudinary",
    summary:
      "Full-stack travel and property-listing platform featuring session authentication, authorization, cloud image uploads, reviews, and server-side validation.",
    highlights: [
      "Structured with MVC architecture, RESTful routing, Express sessions persisted in MongoDB Atlas (connect-mongo), and Passport.js auth.",
      "Implemented ownership-based authorization, Joi schema validation, flash messaging, and cascading review deletion.",
      "Integrated Multer with Cloudinary for image storage and deployed live on Render."
    ],
    stack: ["Node.js", "Express.js", "MongoDB Atlas", "Passport.js", "EJS", "Bootstrap 5", "Cloudinary"],
    images: [
      {
        src: "images/projects/wanderlust.jpg",
        caption: "WanderLust interface — property listings grid, country search, and tax-toggle controls."
      }
    ],
    githubUrl: "https://github.com/SnehalChaithanya-07/WanderLust",
    liveUrl: null
  },
  {
    id: "listenmusic",
    title: "ListenMusic — Music Streaming UI",
    category: "web",
    categoryLabel: "Frontend Web",
    subtitle: "Interactive Audio Player & Responsive Playlist Interface",
    summary:
      "Responsive web music player featuring a split library sidebar, curated playlist cards, and interactive playback controls built with HTML5, CSS3, and JavaScript.",
    highlights: [
      "Designed a dark-themed two-panel layout with responsive navigation, search controls, and playlist grids.",
      "Implemented interactive playback controls (play/pause, previous/next, volume control) in JavaScript.",
      "Deployed as a live static web application on GitHub Pages."
    ],
    stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive UI"],
    images: [
      {
        src: "images/projects/listenmusic.png",
        caption: "ListenMusic live webpage — library sidebar, playlist cards, and player bar."
      }
    ],
    githubUrl: "https://github.com/SnehalChaithanya-07/ListenMusic",
    liveUrl: "https://snehalchaithanya-07.github.io/ListenMusic/"
  },
  {
    id: "cineverse",
    title: "Cineverse — Streaming Platform UI",
    category: "web",
    categoryLabel: "Frontend Web",
    subtitle: "Modern Entertainment Landing Page & Media Grid",
    summary:
      "Sleek streaming-service landing page and catalog interface with hero banner, responsive media rows, and FAQ accordion built with HTML5 and CSS3.",
    highlights: [
      "Crafted a high-contrast dark media layout with hero call-to-action, featured rows, and clean typography.",
      "Built responsive breakpoints for desktop and mobile viewports without external UI frameworks.",
      "Published and hosted live on GitHub Pages."
    ],
    stack: ["HTML5", "CSS3", "Flexbox / Grid", "Responsive Design"],
    images: [
      {
        src: "images/projects/cineverse.png",
        caption: "Cineverse live webpage — hero banner and streaming catalog layout."
      }
    ],
    githubUrl: "https://github.com/SnehalChaithanya-07/Cineverse",
    liveUrl: "https://snehalchaithanya-07.github.io/Cineverse/"
  }
];
