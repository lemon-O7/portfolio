export const PROJECTS = [
  {
    id: 'paytrace',
    order: 1,
    title: 'PayTrace',
    context: 'Team of 5 · PayPal AI Hackathon 2026',
    summary:
      'Built ShelfSwipe seller onboarding featuring Channel3 catalog discovery, an MCP client, and product approval APIs, alongside seller verification and LangGraph tool tracing with LangSmith.',
    highlights: [
      'ShelfSwipe seller onboarding with Channel3 catalog discovery and MCP client integration',
      'Product approval APIs and seller verification workflow',
      'LangGraph tool execution tracing instrumented with LangSmith',
    ],
    stack: ['LangGraph', 'LangSmith', 'MCP', 'Python', 'APIs'],
    repoUrl: null, // [Placeholder: PayTrace repository URL]
    demoUrl: null, // [Placeholder: PayTrace demo URL]
  },
  {
    id: 'smart-aqi',
    order: 2,
    title: 'Smart AQI',
    context: '1st Runner-Up · AI Synergy Hackathon 2026',
    summary:
      'React AQI forecasting and health advisory application for Delhi, Gwalior, and Shillong using moving averages plus linear trend over 7 AQICN stations, with English and Hindi support.',
    highlights: [
      'Forecasting with moving averages and linear trend across 7 AQICN monitoring stations',
      'City coverage for Delhi, Gwalior, and Shillong with actionable health advisories',
      'Bilingual interface supporting both English and Hindi',
    ],
    stack: ['React', 'JavaScript', 'AQICN API', 'Time-Series Forecasting'],
    repoUrl: null, // [Placeholder: Smart AQI repository URL]
    demoUrl: null, // [Placeholder: Smart AQI demo URL]
  },
  {
    id: 'hand-gesture-voice-nav',
    order: 3,
    title: 'Hand Gesture & Voice Navigation',
    context: 'Co-developed · Led modular refactor',
    summary:
      'Multimodal navigation system powered by MediaPipe and a Random Forest classifier across 6 gestures, achieving 92.8% validation accuracy.',
    highlights: [
      'Trained Random Forest gesture classifier on MediaPipe hand landmarks (6 gestures)',
      'Achieved 92.8% validation accuracy',
      'Led the modular codebase refactor for cleaner separation of capture, inference, and actions',
    ],
    stack: ['Python', 'MediaPipe', 'OpenCV', 'Scikit-learn', 'Random Forest'],
    repoUrl: null, // [Placeholder: Hand Gesture & Voice Navigation repository URL]
    demoUrl: null, // [Placeholder: Hand Gesture & Voice Navigation demo URL]
  },
  {
    id: 'paperpulse',
    order: 4,
    title: 'PaperPulse',
    context: 'Flask · NLP Research Tool',
    summary:
      'Flask research trend analyser using spaCy and TF-IDF to surface topic patterns, exportable as CSV reports and backed by 13 automated tests.',
    highlights: [
      'Text processing and keyword/trend extraction with spaCy and TF-IDF',
      'Structured CSV report generation for downstream analysis',
      'Verified with a 13-test automated suite',
    ],
    stack: ['Flask', 'Python', 'spaCy', 'TF-IDF', 'Pytest'],
    repoUrl: null, // [Placeholder: PaperPulse repository URL]
    demoUrl: null, // [Placeholder: PaperPulse demo URL]
  },
  {
    id: 'svm-kernel-visualizer',
    order: 5,
    title: 'SVM Kernel Visualizer',
    context: 'Interactive ML Exploration',
    summary:
      'Interactive Support Vector Machine visualizer comparing linear, RBF, and polynomial kernels with live C and gamma hyperparameter tuning across 5 datasets.',
    highlights: [
      'Supports linear, RBF, and polynomial kernel decision boundaries',
      'Live C and gamma tuning across 5 selectable datasets',
    ],
    stack: ['Python', 'Scikit-learn', 'Matplotlib', 'NumPy'],
    repoUrl: null, // [Placeholder: SVM Kernel Visualizer repository URL]
    demoUrl: null, // [Placeholder: SVM Kernel Visualizer demo URL]
  },
];
