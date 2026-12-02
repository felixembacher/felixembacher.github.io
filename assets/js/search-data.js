// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Check the latest through Google Scholar.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Engineering demos, system prototypes, internal tooling, and open-source code.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, work experience, publications, technical and AI skills, and social work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-presented-neural-rendering-for-sensor-adaptation-in-3d-object-detection-at-ieee-iv-2025-in-cluj-napoca-romania",
          title: 'Presented Neural Rendering for Sensor Adaptation in 3D Object Detection at IEEE IV...',
          description: "",
          section: "News",},{id: "news-our-paper-searchad-large-scale-rare-image-retrieval-dataset-for-autonomous-driving-is-accepted-at-cvpr-2026",
          title: 'Our paper SearchAD: Large-Scale Rare Image Retrieval Dataset for Autonomous Driving is accepted...',
          description: "",
          section: "News",},{id: "news-the-searchad-dataset-is-now-online-on-hugging-face",
          title: 'The SearchAD dataset is now online on Hugging Face.',
          description: "",
          section: "News",},{id: "news-the-searchad-rare-image-retrieval-benchmark-for-autonomous-driving-is-now-online-on-the-competition-website",
          title: 'The SearchAD rare image retrieval benchmark for autonomous driving is now online on...',
          description: "",
          section: "News",},{id: "news-visiting-cvpr-2026-in-denver-colorado-and-presenting-my-work-and-recent-paper",
          title: 'Visiting CVPR 2026 in Denver, Colorado, and presenting my work and recent paper....',
          description: "",
          section: "News",},{id: "projects-neural-rendering-for-sensor-adaptation",
          title: 'Neural Rendering for Sensor Adaptation',
          description: "Reusing labeled data across vehicle types: neural rendering converts camera data recorded on one carline into the sensor setup of another, so 3D object detectors transfer without new recordings.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/neural-sensor-adaptation/";
            },},{id: "projects-scene-mining-search-tool",
          title: 'Scene Mining Search Tool',
          description: "Finding rare, safety-critical objects and driving scenes in large-scale fleet data with vision-language models, and turning them into labeled training data.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rare-object-scene-retrieval/";
            },},{id: "projects-retrieval-data-loop",
          title: 'Retrieval Data Loop',
          description: "Closing the loop between retrieval and training: a failure of the driving model becomes a text query, matching scenes are retrieved from fleet data, and the model is patched in a targeted way.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/retrieval-data-loop/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
