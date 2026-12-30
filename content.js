/* =====================================================================
   SITE CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit to change what the website says.

   How to edit safely:
   - Only change the text between quotes: "like this".
   - Keep every comma, bracket { } [ ] and quote in place.
   - To add a project, copy one whole { ... } block in "projects",
     paste it below, and change the text.
   - If you need a quote mark inside text, use ' or write \"
   - After saving, refresh the page. If the page goes blank, a comma or
     quote is probably missing near the line you just changed.
   ===================================================================== */

window.SITE = {

  /* ---------- Basic info ---------- */
  profile: {
    name: "Yasir Nawaz",
    initials: "YN",
    eyebrow: "AI/ML Researcher · Data Scientist · MS Computer Science",
    // The headline. Words inside *stars* are shown in teal italics.
    headline: "I build *trustworthy* AI for real-world problems.",
    intro:
      "I'm Yasir Nawaz, an MS Computer Science student at the University of Central Arkansas (4.0 GPA, May 2027). I take messy, real-world data and turn it into AI that helps people, especially in healthcare and disaster response. I care about results that hold up outside the lab, because a model is only useful if people can rely on it.",
    photo: "assets/img/portrait",          // without .jpg / .webp
    photoAlt: "Yasir Nawaz in a suit with a conference badge",
    photoBadgeSmall: "Presented first-author paper",
    photoBadge: "IEEE BigData 2026",
    location: "Conway, Arkansas",
    email: "ynjiskani@gmail.com"
  },

  /* ---------- Links ---------- */
  links: {
    linkedin: "https://www.linkedin.com/in/yasir-nawaz-ba326122a",
    github: "https://github.com/YasirNawaz-Codez",
    // Add these later if you create them, e.g. "https://scholar.google.com/..."
    // Leave as "" to hide the button.
    scholar: "",
    orcid: ""
  },

  /* ---------- CV files ----------
     To update a CV: replace the PDF inside the "cv" folder with a new file
     that has EXACTLY the same name. The website picks it up automatically.
     If you only have one CV, point both to the same file. */
  cv: {
    academic: "cv/Yasir-Nawaz-Academic-CV.pdf",
    resume: "cv/Yasir-Nawaz-Resume.pdf"
  },

  /* ---------- Numbers under the hero ----------
     "count" numbers animate from 0. Use "text" for anything that is not a number. */
  highlights: [
    { count: 4.0, decimals: 1, label: "MS Computer Science GPA" },
    { text: "IEEE", label: "BigData 2026 first-author paper" },
    { count: 3, label: "research studies: published, submitting, thesis" },
    { count: 18082, label: "image-tweet pairs audited for label quality" }
  ],

  /* ---------- "For labs" view ---------- */
  labs: {
    kicker: "Research interests",
    heading: "I want to use AI where it makes a real difference, and make sure it can be trusted when it gets there.",
    items: [
      { title: "AI for healthcare", text: "Medical imaging models for microscopy and MRI that keep working across clinics, stains and scanners." },
      { title: "Trustworthy ML", text: "Calibration, robustness to domain shift, and knowing when a model should not answer." },
      { title: "AI for disaster response", text: "Multimodal crisis data and LLM summaries that help responders act faster." },
      { title: "Data-centric AI", text: "Auditing datasets, label quality and leakage, and when LLM labels help or hurt." }
    ]
  },

  /* ---------- "For teams" view ---------- */
  teams: {
    kicker: "For hiring teams · Available May 2027",
    heading: "What I can bring to your team.",
    items: [
      { title: "Models that ship", text: "Transfer learning, transformers and LLM APIs, from notebook to FastAPI and mobile apps." },
      { title: "Data you can trust", text: "Leakage and duplicate detection, calibration, bootstrap confidence intervals." },
      { title: "Real problems, real data", text: "Hospital programs, disaster-response data and applied research, not just benchmark datasets." },
      { title: "Communication", text: "Presented my paper at IEEE BigData 2026 and lead the Global Student Association at UCA." }
    ]
  },

  /* ---------- About ---------- */
  about: {
    photo: "assets/img/about",
    photoAlt: "Yasir Nawaz smiling outside on a snowy day",
    paragraphs: [
      "I earned my Bachelor of Science in Computer Science at FAST-NUCES in Pakistan and then worked as a programmer analyst at Aga Khan University Hospital, supporting systems for community health programs. That work showed me how much public health facilities rely on good data and good tools, and it made me want my work to help people in healthcare who need it most. Even a small project or paper can contribute to that, and maybe one day help save someone.",
      "That goal brought me to the University of Central Arkansas. My research looks at what happens when models meet imperfect data: missing labels, shifted microscopy images and rewards that can be gamed. I have also built a brain tumor classifier trained on more than 7,000 MRI scans, and implemented Zero-DCE, a model that brightens low-light images without needing paired training data.",
      "Outside research, I serve as President of the Global Student Association at UCA for 2026-2027, and I have led orientation week for new international graduate students twice. When I'm not working, you will usually find me playing cricket or pickleball, or at a game night playing cards with friends and colleagues."
    ]
  },

  /* ---------- Research ----------
     The first study is shown large with a photo. Each study has its own page
     at research/<slug>/ . "page" holds what that page shows. */
  research: [
    {
      slug: "crisismmd",
      badge: "Published · IEEE BigData 2026 · First author",
      badgeColor: "teal",
      title: "CrisisMMD++: Auditing and LLM-Assisted Re-Annotation of Multimodal Crisis Data",
      shortTitle: "CrisisMMD++: auditing and re-annotating multimodal crisis data",
      summary: "Disaster responders depend on AI that reads social media during emergencies. I found that the main dataset behind these models is missing 80.5% of its damage labels, and that filling the gaps with LLM labels made models worse (macro-F1 0.42 → 0.36).",
      image: "assets/img/ieee-bigdata",
      imageAlt: "Yasir Nawaz at the IEEE BigData 2026 conference",
      page: {
        venue: "Published · IEEE BigData 2026 · Special Session on Intelligent Data Mining",
        authors: ["Yasir Nawaz", "Kaleb Tangen", "Ademola Adesokan"],
        affiliation: "University of Central Arkansas",
        heroImage: "assets/img/presenting",
        heroImageAlt: "Yasir presenting CrisisMMD++ at IEEE BigData 2026",
        buttons: [
          { label: "Code and annotations", url: "https://github.com/Data-Mining-Project-Group/crisisMMDplusplus" },
          { label: "IEEE Xplore link coming soon", url: "" }
        ],
        numbers: [
          { value: "18,082", label: "image-tweet pairs audited across 7 disasters" },
          { value: "80.5%", label: "lacked a concrete human damage-severity label" },
          { value: "1,776", label: "perceptually similar rows in 703 clusters" },
          { value: "0.42 → 0.36", label: "human-referenced macro-F1 after adding LLM labels" }
        ],
        sections: [
          { label: "Problem", heading: "A benchmark is only as good as its labels.",
            text: "CrisisMMD is a key benchmark for multimodal disaster-response models, yet most of its damage-severity labels are missing and similar images appear in both training and test splits. Filling the gap with LLM labels is tempting, but does more coverage actually mean better data?" },
          { label: "Real-world impact",
            text: "During floods, earthquakes and hurricanes, social media posts can show responders where damage is worst. Models trained on this dataset are meant to help with that, so missing labels and leaked test data mean their reported accuracy may not hold during a real disaster. This study gives a corrected, documented version of the data and shows why LLM labels should be checked against people before they are trusted." },
          { label: "Method", cards: [
            { kicker: "Phase 1", title: "Audit", text: "Label completeness, class imbalance, MD5 and perceptual-hash duplicates, cross-split contamination." },
            { kicker: "Phase 2", title: "Re-annotate", text: "GPT-4o-mini labels from tweet and image, plus entailment, evidence boxes and image-quality metadata." },
            { kicker: "Phase 3", title: "Evaluate", text: "Matched DistilBERT and DenseNet121 models, duplicate-aware splits, repeated seeds and majority baselines." }
          ]},
          { label: "Findings", list: [
            "GPT-4o-mini gave a concrete severity label to 7,915 of 14,455 unlabeled instances, but it rated 87.65% of human-labeled images as severe.",
            "Against a common human reference, LLM-supervised models scored lower macro-F1 for damage (0.286 vs 0.421) and humanitarian tasks (0.393 vs 0.461).",
            "Expanding damage training data from 2,539 to 10,331 records reduced macro-F1 from 0.42 to 0.36. More labels did not lead to better models."
          ]},
          { label: "My role",
            text: "I led this project from start to finish as first author. I designed the dataset audit, built the LLM re-annotation pipeline and prompts, planned the experiments and evaluation protocols, ran the blind human survey, analysed the results and wrote the paper. My co-authors helped run model training under my direction." },
          { label: "Outputs", links: [
            { label: "Paper: IEEE Xplore link coming soon", url: "" },
            { label: "Code and derived annotations on GitHub", url: "https://github.com/Data-Mining-Project-Group/crisisMMDplusplus" },
            { label: "Blind survey tool on GitHub", url: "https://github.com/YasirNawaz-Codez/crisismmd-survey" }
          ]}
        ]
      }
    },
    {
      slug: "malaria-thesis",
      badge: "MS thesis · in progress",
      badgeColor: "blue",
      title: "Robustness, Adaptation and Confidence Reliability of Falciparum-Vivax Classification in Thick Blood Smears",
      shortTitle: "Malaria species classification under microscopy shift",
      summary: "Malaria kills hundreds of thousands of people a year, mostly where lab experts are scarce. My thesis tests whether AI diagnosis still works when it moves to a new clinic with different microscopes and stains, and when its confidence can be trusted.",
      cta: "Read about the thesis",
      page: {
        venue: "MS thesis · in progress · expected May 2027",
        fullTitle: "Robustness, Adaptation and Confidence Reliability of Falciparum-Vivax Classification in Thick Blood Smears under Controlled Microscopy Shifts",
        authors: ["Yasir Nawaz"],
        affiliation: "Department of Computer Science, University of Central Arkansas",
        pipeline: [
          { title: "Thick smear images", text: "all fields of one patient" },
          { title: "EfficientNet-B0", text: "per-image species score" },
          { title: "Patient score", text: "mean over images" },
          { title: "Temperature", text: "optional recalibration" },
          { title: "Accept or abstain", text: "confidence gate" }
        ],
        numbers: [
          { value: "300", label: "patients, 150 Falciparum and 150 Vivax" },
          { value: "4,833", label: "NIH thick-smear images" },
          { value: "5 levels", label: "of colour, blur and noise shift" },
          { value: "~51", label: "planned training runs" }
        ],
        sections: [
          { label: "Problem", heading: "High accuracy in one lab does not mean high accuracy in the next.",
            text: "Deep learning models for malaria microscopy often report accuracy above 95%, but they are trained on a few clean benchmark datasets. In clinics with different stains, microscopes and smear quality, it is unclear how well they work, how much new data they need, and whether their confidence can still be trusted." },
          { label: "Questions", cards: [
            { kicker: "RQ1 · Robustness", text: "How much does patient-level P. falciparum versus P. vivax classification degrade as colour, blur and noise shifts get stronger?" },
            { kicker: "RQ2 · Adaptation", text: "How many new patients from a shifted setting are needed to recover performance, measured at 2, 6 and 20 patients per species?" },
            { kicker: "RQ3 · Confidence", text: "Does the model stay well calibrated under shift, and do adaptation, shift-augmented training and temperature recalibration reduce high-confidence errors?" }
          ], stacked: true },
          { label: "Method", list: [
            "Patient-disjoint splits on the NIH Malaria Screener thick-smear data, so no patient appears in both training and testing.",
            "EfficientNet-B0 as the main model, with a small ResNet50 replication, and controlled synthetic shifts at five strengths.",
            "Few-shot fine-tuning on new patients, with six independent draws per budget to show how much results vary.",
            "Calibration and selective prediction measured with Brier score, log-loss, high-confidence error rate and risk-coverage curves.",
            "Patient-level bootstrap confidence intervals, and MP-IDB thin smears as an exploratory external stress test."
          ]},
          { label: "Why it matters",
            text: "Malaria still causes hundreds of thousands of deaths every year, mostly in places with limited lab resources. A tool that knows when it is unsure, and says so, is safer than one that is confidently wrong. This thesis measures that directly, in patients rather than images, so the results speak to how a clinic would actually use the model." },
          { label: "Status",
            text: "Research design and literature review complete. Experiments are under way, and results will be added here as they come in. Thesis defense expected in May 2027." }
        ]
      }
    },
    {
      slug: "reward-hacking",
      badge: "Manuscript complete · first author",
      badgeColor: "amber",
      title: "When Rewards Get Gamed: Reward Hacking in Preference-Optimized Role-Aware Crisis Summarization",
      shortTitle: "When Rewards Get Gamed: reward hacking in crisis summarization",
      summary: "Police, firefighters and paramedics each need a different summary of the same crisis tweet. I trained a small model that agencies could run locally, found it learned to game its training reward, and fixed it so it keeps more key facts (0.70 vs 0.56).",
      page: {
        venue: "Manuscript complete · preparing for submission",
        authors: ["Yasir Nawaz", "Muhammad Basit", "Ademola Adesokan"],
        affiliation: "University of Central Arkansas",
        buttons: [ { label: "Code and data released on acceptance", url: "" } ],
        numbers: [
          { value: "6,001", label: "role-labeled crisis tweets (FReCS)" },
          { value: "0.70", label: "key facts kept by the final model, vs 0.56" },
          { value: "40% → 2-6%", label: "repetition after a decoding fix, no retraining" },
          { value: "75% → 45%", label: "\"should monitor\" filler after a likelihood term" }
        ],
        sections: [
          { label: "Problem", heading: "A small model learned to please the reward, not the responder.",
            text: "Police, firefighters and paramedics need different short summaries of the same crisis tweet. A practical recipe is to distill a large language model into a small one that an agency can run locally, then refine it with Direct Preference Optimization using a simple rule-based reward. The catch: rule-based rewards are easy to exploit." },
          { label: "Real-world impact",
            text: "Emergency agencies often cannot send sensitive data to large cloud models, so small local models matter. If such a model learns to repeat safe-sounding phrases instead of the facts, a responder could miss what is actually happening. This work shows how to spot those shortcuts early and fix them, so small models stay useful when it counts." },
          { label: "Setup", list: [
            "GPT-4o-mini as the teacher, writing role-aware summaries for each tweet.",
            "t5-small as the student, first distilled from the teacher, then refined with DPO.",
            "Chosen and rejected summary pairs ranked by a transparent, rule-based reward, revised step by step.",
            "Evaluation with key-fact recall, ROUGE, phrase and repetition rates, an LLM judge and blind human labels."
          ]},
          { label: "What happened", timeline: [
            { kicker: "Reward v1", text: "The phrase \"scene security\" showed up in 94.0% of summaries." },
            { kicker: "Reward v2", text: "That shortcut disappeared, but \"should monitor\" appeared in 84.2% and repetition in 65.2%." },
            { kicker: "Seven candidates", text: "With more candidates per tweet, the student copied 80% of its content words from the tweet." },
            { kicker: "Targeted fixes", text: "A copy penalty, key-fact salience, an invented-fact rule and a decoding block on repeated bigrams removed most shortcuts.", good: true }
          ]},
          { label: "Findings", list: [
            "Each bias was already visible in the training pairs before training: chosen summaries reused more tweet words than rejected ones (0.35 vs 0.21), and DPO amplified the gap.",
            "A random-pair control showed the reward ranking both preserved key facts and created the bad habits. Changing the DPO temperature had no effect.",
            "An LLM judge rated the students on par with the teacher, but blind human labels still favored the teacher (71% vs 100% acceptable)."
          ]},
          { label: "My role",
            text: "I led this study as first author. I designed the rule-based rewards and each revision, built the distillation and DPO training pipeline, traced each shortcut back to its cause, ran the evaluations and wrote the paper. My co-authors helped run models under my direction." }
        ]
      }
    }
  ],

  /* ---------- Projects ----------
     "problem" is the one-line real-world problem shown on the card.
     "category" must be one of the filter names in projectFilters.
     The first 6 are shown first; the rest appear after "Show all". */
  projectFilters: ["All", "Health", "Vision", "NLP", "Data", "Software"],
  projects: [
    { title: "MRI Brain Tumor Classification", problem: "Reading brain MRIs takes specialist time that many hospitals lack.", tag: "Health · Computer vision", category: "Health",
      metric: "91.7%", metricLabel: "test accuracy, fine-tuned VGG16",
      text: "Four-class tumor classifier on 7,000+ MRI scans, comparing VGG16, ResNet50 and MobileNetV2 with augmentation and fine-tuning.",
      stack: "TensorFlow · Keras · transfer learning",
      url: "https://github.com/YasirNawaz-Codez/MRI-Based-Brain-Tumor-Classification-Using-Transfer-Learning" },
    { title: "Zero-DCE Low-Light Enhancement", problem: "Photos taken in poor light hide detail that people and models need.", tag: "Computer vision", category: "Vision",
      metric: "12.65 dB", metricLabel: "avg PSNR, LOL eval15",
      text: "Unsupervised deep curve estimation that brightens dark photos without paired training data.",
      stack: "TensorFlow · Keras",
      url: "https://github.com/YasirNawaz-Codez/Zero-DCE-AI-Powered-Image-Brightening-for-Low-Light-Photography" },
    { title: "CrisisMMD++ Blind Survey", problem: "Checking whether people trust LLM-made labels as much as human ones.", tag: "Data · Evaluation", category: "Data",
      metric: "200", metricLabel: "blind human judgments",
      text: "Web survey comparing human and LLM damage-severity labels without revealing their source.",
      stack: "Python · web",
      url: "https://github.com/YasirNawaz-Codez/crisismmd-survey" },
    { title: "SmartRecall", problem: "Turning study notes into practice questions takes students hours.", tag: "LLM · Web app", category: "NLP",
      metric: "Gemini", metricLabel: "notes to flashcards",
      text: "Paste notes or a textbook excerpt and get AI-generated question and answer flashcards, saved into study decks.",
      stack: "Flask · SQLite · Gemini API · pytest",
      url: "https://github.com/YasirNawaz-Codez/smartrecall" },
    { title: "Stock Price Forecasting", problem: "Spotting patterns in noisy financial time series.", tag: "Data · Time series", category: "Data",
      metric: "LSTM", metricLabel: "sequence model",
      text: "Time-series forecasting pipeline with preprocessing, model training and visual evaluation.",
      stack: "Python · scikit-learn · Pandas",
      url: "https://github.com/YasirNawaz-Codez/Stock_Price_Prediction_using_LSTM" },
    { title: "Real-Time Scam Call Detection", problem: "Phone scams cost people money before they realise what is happening.", tag: "NLP · Mobile", category: "NLP",
      metric: "Live", metricLabel: "in-call fraud alerts",
      text: "Final year project: a mobile app that transcribes calls with Whisper and flags scam patterns with GPT-3.5 while the call is happening.",
      stack: "React Native · Python · Whisper · Firebase",
      url: "https://github.com/YasirNawaz-Codez/RAD" },
    { title: "Cyber-Attack Classification", problem: "Telling attack types apart in network traffic.", tag: "Data · Machine learning", category: "Data",
      metric: "99.9%", metricLabel: "accuracy, KNN and MLP",
      text: "Grouped 23 network attack types into 5 classes, selected features with correlation analysis, and compared Decision Tree, KNN and neural network classifiers, plus clustering.",
      stack: "Python · scikit-learn · Pandas",
      url: "https://github.com/YasirNawaz-Codez/Cyber-Attack-Classification" },
    { title: "CIFAR-10 Image Classifier", problem: "Learning image classification from the ground up.", tag: "Computer vision", category: "Vision",
      metric: "~63%", metricLabel: "test accuracy, 10 classes",
      text: "A convolutional network built and trained from scratch in PyTorch, with saved weights and predictions on new images.",
      stack: "PyTorch · torchvision",
      url: "https://github.com/YasirNawaz-Codez/PyTorch---Image-Classification-with-CIFAR-10-using-CNN" },
    { title: "Image Steganography with Encryption", problem: "Hiding a message inside an image so only the key holder can read it.", tag: "Security · Image processing", category: "Software",
      metric: "XOR", metricLabel: "key-based encryption",
      text: "Hides secret text inside images and recovers it only with the right key, combining steganography and cryptography.",
      stack: "Python · OpenCV",
      url: "https://github.com/YasirNawaz-Codez/Image-Steganography-with-Encryption-and-Decryption" },
    { title: "Crowdfunding DApp", problem: "Releasing crowdfunding money only when a campaign reaches its goal.", tag: "Blockchain · Web", category: "Software",
      metric: "Ethereum", metricLabel: "smart contracts",
      text: "Decentralized app to create, browse and fund campaigns, with Solidity contracts that release funds only when goals are met.",
      stack: "React · Solidity · Hardhat · MetaMask",
      url: "https://github.com/YasirNawaz-Codez/CrowdFunding-Dapp" }
  ],

  /* ---------- Experience (newest first) ---------- */
  experience: [
    { dates: "May 2026 - Aug 2026", role: "Graduate Research Assistant", org: "University of Central Arkansas",
      text: "Nokia-sponsored research on 5G network slicing security. Designed attack scenarios and mitigation strategies and evaluated them in simulation." },
    { dates: "Apr 2025 - Jul 2025", role: "Programmer Analyst", org: "Aga Khan University Hospital, Karachi",
      text: "Built a Flutter inventory management prototype, managed attendance systems for 200+ community health workers and maintained .NET dashboards." },
    { dates: "Jul 2023 - Aug 2023", role: "Networking Intern", org: "NADRA, Islamabad",
      text: "Configured network switches and server security protocols in the Networks Directorate and earned Fortinet NSE 1, 2 and 3 certifications." },
    { dates: "Jun 2023 - Jul 2023", role: "Web Development Intern", org: "Sapphire Consulting Services, Karachi",
      text: "Built a responsive social media marketing website with PHP, HTML/CSS and MySQL." }
  ],

  /* ---------- Education and leadership ---------- */
  education: [
    { title: "MS Computer Science", detail: "University of Central Arkansas · expected May 2027", tag: "GPA 4.0" },
    { title: "BS Computer Science", detail: "FAST-NUCES, Pakistan · 2020 - 2024 · Dean's Certificate" },
    { title: "President, Global Student Association", detail: "University of Central Arkansas · 2026 - 2027" },
    { title: "Team Leader, Global Welcome Orientation Week", detail: "UCA · January and August 2026" }
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: "Machine learning and AI", items: ["PyTorch", "TensorFlow / Keras", "scikit-learn", "Transformers", "LLM APIs", "DPO"] },
    { group: "Data science", items: ["Python", "R", "SQL", "Pandas", "Statistics", "Visualization"] },
    { group: "Research and evaluation", items: ["Calibration", "Domain shift", "Bootstrap CIs", "Experimental design", "Dataset auditing"] },
    { group: "Engineering", items: ["FastAPI", "Flask", "React", "Flutter", "Git"] }
  ],

  /* ---------- Contact ---------- */
  contact: {
    heading: "Get in touch",
    text: "Open to data science and ML roles from May 2027, and to PhD positions."
  }
};
