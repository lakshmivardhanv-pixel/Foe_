const storageKey = "vdcYoungFoundersState";

const modules = [
  {
    id: "1.1",
    type: "read",
    title: "1.1 Foundations of Entrepreneurial Leadership",
    writeup: "Entrepreneurial leadership is the ability to lead with innovation, creativity, and problem-solving skills while identifying opportunities and creating value. It helps individuals develop confidence, adaptability, and decision-making abilities required to work in dynamic environments. Entrepreneurial leaders are proactive thinkers who inspire teams, embrace challenges, and continuously learn from experiences. This approach not only supports startup creation but also prepares students to succeed in corporate, social, and innovation-driven careers. Understanding entrepreneurial leadership enables students to connect their skills and interests with future career possibilities while developing a mindset focused on growth, initiative, and impact.",
    keyPoints: [
      "Encourages innovation, leadership, and independent thinking.",
      "Helps students build confidence and adaptability.",
      "Connects entrepreneurial skills with future career opportunities."
    ]
  },
  {
    id: "1.2",
    type: "video",
    title: "1.2 Entrepreneurial Mindset & Career Readiness",
    writeup: "An entrepreneurial mindset enables students to think creatively, solve problems effectively, and adapt to changing professional environments. It encourages students to explore opportunities, take initiative, and approach challenges with confidence and resilience. Entrepreneurial skills such as communication, teamwork, leadership, and critical thinking are highly valuable across startups, corporate organizations, freelancing, and emerging industries. Developing this mindset helps students align their strengths and interests with meaningful career paths while preparing them for future opportunities and innovation-driven roles. It also motivates students to think beyond traditional careers and pursue higher professional aspirations through continuous learning and self-development.",
    keyPoints: [
      "Develops creativity, problem-solving, and leadership skills.",
      "Prepares students for diverse and future-ready career opportunities.",
      "Encourages confidence, initiative, and opportunity-oriented thinking."
    ],
    link: "https://www.indeed.com/career-advice/career-development/entrepreneurial-leadership?utm_source=chatgpt.com#toc-what-is-entrepreneurial-leadership",
    videoId: "njVnaQmtfOE"
  },
  {
    id: "1.3",
    type: "read",
    title: "1.3 Understanding Startup Ecosystems: Global & Indian Perspective",
    writeup: "The startup ecosystem consists of entrepreneurs, investors, incubators, mentors, accelerators, educational institutions, and government initiatives that collectively support innovation and venture creation. Globally, startup ecosystems such as Silicon Valley have become centers of technological advancement and entrepreneurship. In India, the startup ecosystem has rapidly grown with the support of initiatives like Startup India and innovation hubs in cities such as Bengaluru, Hyderabad, and Mumbai. These ecosystems provide mentorship, networking, funding opportunities, and infrastructure support that help transform ideas into scalable ventures. Understanding startup ecosystems exposes students to entrepreneurial role models, innovation culture, and emerging opportunities across industries.",
    keyPoints: [
      "Startup ecosystems support innovation, mentorship, and venture growth.",
      "India is emerging as a strong global startup hub.",
      "Exposure to startup ecosystems inspires entrepreneurial career paths."
    ]
  },
  {
    id: "1.4",
    type: "read",
    title: "1.4 Design Thinking & Innovation Fundamentals",
    writeup: "Design Thinking is a human-centered approach to innovation that focuses on understanding user needs and solving problems creatively. It involves empathy, observation, ideation, prototyping, and testing to develop effective and user-focused solutions. This approach encourages students to think critically, experiment with ideas, and continuously improve solutions based on feedback and real-world understanding. Innovation, in this context, refers to creating meaningful improvements in products, services, or processes that generate value for users and society. Learning Design Thinking helps students strengthen creativity, collaboration, adaptability, and entrepreneurial problem-solving abilities essential for modern careers and venture development.",
    keyPoints: [
      "Design Thinking promotes user-centered innovation and creativity.",
      "Encourages critical thinking, experimentation, and collaboration.",
      "Helps students develop practical problem-solving and innovation skills."
    ],
    link: "https://online.hbs.edu/blog/post/what-is-design-thinking?utm_source=chatgpt.com"
  },
  {
    id: "1.5",
    type: "quiz",
    title: "1.5 Leadership Reflection Quiz",
    questions: [
      "How confident are you in taking initiative during challenging situations?",
      "How comfortable are you with leading a team or project?",
      "How willing are you to take responsibility for solving problems?",
      "How strongly do you believe leadership can create meaningful impact?"
    ]
  },
  {
    id: "1.6",
    type: "quiz",
    title: "1.6 Career Readiness Reflection Quiz",
    questions: [
      "How prepared are you to adapt to rapidly changing industries?",
      "How confident are you in your problem-solving abilities?",
      "How interested are you in exploring entrepreneurial career opportunities?",
      "How willing are you to learn new skills beyond academics?"
    ]
  },
  {
    id: "1.7",
    type: "survey",
    title: "1.7 Module 1 Survey",
    survey: "What are your key takeaways from Module 1?"
  }
];

const stages = [
  {
    id: "2.1",
    type: "read",
    title: "2.1 Understanding User Pain Points & Building Empathy",
    writeup: `Every successful startup begins with understanding a real human problem. Before building apps, websites, or businesses, entrepreneurs first learn to observe people, understand their struggles, and identify what truly frustrates them. These frustrations are called pain points.

A pain point can be something that wastes time, creates confusion, causes stress, or makes everyday life inconvenient. Most people experience these frustrations daily but ignore them. Entrepreneurs notice them carefully and ask, “Why does this problem still exist?”

Examples of Everyday Pain Points
• Students struggling to organize notes and assignment deadlines across multiple platforms
• Long waiting times and difficulty booking appointments in hospitals or clinics
• People facing confusion and delays while using public transportation or ticketing systems

Think of it like this:
“A doctor cannot prescribe medicine without understanding the patient’s pain.”
Similarly, entrepreneurs cannot build meaningful solutions without understanding users deeply.

This is where empathy becomes important. Empathy means seeing problems from another person’s perspective instead of making assumptions. Great innovators observe behaviors, listen carefully, and understand emotions before thinking about solutions.`,
    keyPoints: [
      "Strong startups solve painful and frequent problems.",
      "Observation is one of the strongest entrepreneurial skills.",
      "Empathy helps build solutions people genuinely value."
    ],
    link: "https://www.library.hbs.edu/working-knowledge/how-entrepreneurs-can-find-the-right-problem-to-solve?utm_source=chatgpt.com"
  },
  {
    id: "2.1q",
    type: "complex_quiz",
    title: "2.1 Reflection & Quiz",
    sliders: [
      { q: "How often do you notice problems in everyday life?", type: "frequency" },
      { q: "How important is empathy while building solutions?", type: "importance" },
      { q: "How confident are you in understanding user frustrations?", type: "confidence" },
      { q: "How likely are you to observe problems before suggesting solutions?", type: "likelihood" }
    ],
    quickReflections: [
      "One daily frustration you personally face:",
      "A problem students around you complain about often:",
      "One product/service you feel could be improved:"
    ],
    analysis: [
      "Why do people continue using bad solutions sometimes?",
      "What makes a problem emotionally frustrating for users?"
    ]
  },
  {
    id: "2.2",
    type: "read",
    title: "2.2 Industry Trends, Passion & Problem Alignment",
    writeup: `Industries around the world are changing rapidly because of technology, social behavior, and global challenges. Artificial Intelligence, sustainability, creator economy, healthcare innovation, and digital learning are reshaping the future. These changes create new opportunities for entrepreneurs and innovators.

However, not every trend becomes the right opportunity for everyone. The most meaningful ventures happen when personal interests, real-world problems, and industry opportunities come together.

Examples of Passion & Industry Alignment
• A student interested in fitness exploring health-tech or wellness solutions
• Someone passionate about environmental issues working on sustainability or climate-tech ideas
• A student interested in education identifying gaps in learning platforms or student productivity tools

Passion matters because entrepreneurship involves challenges, failures, and continuous learning. People who genuinely care about the problem stay motivated longer and think more creatively.

Analogy
“Building a startup without passion is like running a marathon without knowing why you started.”`,
    keyPoints: [
      "Industry trends create entrepreneurial opportunities.",
      "Passion improves long-term commitment and creativity.",
      "The best opportunities exist where personal interest meets real-world problems."
    ],
    link: "https://www.d-eship.com/articles/the-problem-statement-canvas-a-deep-dive-in-problem-definition-for-startups-and-innovation-teams/?utm_source=chatgpt.com"
  },
  {
    id: "2.2q",
    type: "complex_quiz",
    title: "2.2 Reflection & Quiz",
    sliders: [
      { q: "How aware are you of current industry trends?", type: "awareness" },
      { q: "How strongly do your interests align with solving real-world problems?", type: "agreement" },
      { q: "How interested are you in innovation-driven careers?", type: "interest" },
      { q: "How important is passion while building a startup or project?", type: "importance" }
    ],
    quickReflections: [
      "One industry that excites you the most:",
      "A trend you think will shape the future:",
      "A problem area you would like to work on:"
    ],
    analysis: [
      "Why do passionate founders stay committed longer?",
      "Can someone succeed in solving problems they do not care about deeply? Why?"
    ]
  },
  {
    id: "2.3",
    type: "read",
    title: "2.3 Falling in Love with the Problem",
    writeup: `“Most failed startups were solutions searching for problems.”
One of the biggest mistakes young innovators make is building something exciting without checking whether people actually need it. Many students immediately think about apps, AI tools, or features before understanding the real problem.

Successful entrepreneurs focus deeply on understanding:
• Why the problem exists
• Who experiences it most
• How often it occurs
• Why existing solutions fail

This mindset is called falling in love with the problem, not the solution.

Examples of Problem-First Thinking
• Food delivery startups succeeded because people wanted convenience and time-saving options
• Online payment platforms grew because users wanted faster and simpler transactions
• Learning platforms became popular because students needed flexible and accessible education

Trigger Thought
“People rarely care about your idea. They care about whether their problem disappears.”
When entrepreneurs deeply understand problems, better solutions naturally emerge.`,
    keyPoints: [
      "Strong problem understanding creates stronger solutions.",
      "Users care more about outcomes than technology.",
      "Validation is more important than assumptions."
    ],
    link: "https://youtube.com/shorts/3_2VMiznh_k?si=8nXMEAS8pXX_lpI0"
  },
  {
    id: "2.3q",
    type: "complex_quiz",
    title: "2.3 Reflection & Quiz",
    sliders: [
      { q: "How important is understanding the problem before building solutions?", type: "importance" },
      { q: "How likely are you to validate a problem before creating a product?", type: "likelihood" },
      { q: "How confident are you in identifying meaningful user pain points?", type: "confidence" },
      { q: "How strongly do you believe users care more about outcomes than features?", type: "agreement" }
    ],
    quickReflections: [
      "One problem you think is still poorly solved:",
      "A startup that solved a meaningful problem effectively:",
      "One reason startups fail according to you:"
    ],
    analysis: [
      "Why do many startups fail despite having advanced technology?",
      "What happens when founders become too attached to their solutions?"
    ]
  },
  {
    id: "2.4",
    type: "read",
    title: "2.4 Identifying Problems Worth Solving & Root Cause Thinking",
    writeup: `“If you solve the wrong problem perfectly, the solution still fails.”
Not every problem is worth solving. Some problems are temporary, low-impact, or not important enough for users to care about. Entrepreneurs must learn how to identify problems that create meaningful impact and long-term value.

A problem becomes worth solving when it is frequent, painful, affects many people, and is not solved effectively by existing options. However, understanding only the surface problem is not enough — innovators must identify the root cause behind it.

Examples of Root Cause Thinking
• Students missing deadlines because assignments are spread across multiple platforms
• Traffic congestion caused not only by vehicles, but also poor route planning and signal management
• Users abandoning apps because of confusing navigation and complicated onboarding experiences

Analogy
“Treating symptoms without finding the root cause is like repainting a wall without fixing the crack underneath.”

Simple Root Cause Techniques
• Asking “Why?” repeatedly (5 Whys Method)
• Observing user behavior
• Conducting short interviews
• Identifying repeated patterns in complaints`,
    keyPoints: [
      "Real innovation solves meaningful and validated problems.",
      "Root cause understanding leads to stronger solutions.",
      "Impactful ideas begin with deep observation and curiosity."
    ]
  },
  {
    id: "2.4q",
    type: "complex_quiz",
    title: "2.4 Reflection & Quiz",
    sliders: [
      { q: "How confident are you in identifying meaningful problems?", type: "confidence" },
      { q: "How important is root cause analysis before solution building?", type: "importance" },
      { q: "How often do you question why a problem exists?", type: "frequency" },
      { q: "How important is impact while selecting a problem to solve?", type: "importance" }
    ],
    quickReflections: [
      "A real-world problem that affects many people:",
      "One possible root cause behind that problem:",
      "A problem you believe is worth solving:"
    ],
    analysis: [
      "Why is solving surface-level problems sometimes ineffective?",
      "How does identifying root causes improve innovation quality?"
    ]
  }
];

const mentorComments = [
  {
    name: "Dr. Meera K.",
    focus: "Customer discovery",
    comment: "Your opportunity is promising. Add two interviews with non-friends so the evidence becomes stronger."
  },
  {
    name: "VDC Mentor Desk",
    focus: "Prototype",
    comment: "Turn the idea into a one-screen demo or service storyboard before building the full product."
  },
  {
    name: "Startup Coach",
    focus: "Pitch clarity",
    comment: "Your pitch should open with the customer pain, not the product name. Lead with the human problem."
  }
];

const surveyQuestions = [
  { key: "founderName", label: "What is your name?", placeholder: "Example: Ananya Rao", type: "text" },
  { key: "ventureName", label: "What is your venture called?", placeholder: "Example: CampusLoop", type: "text" },
  {
    key: "sector",
    label: "Which sector fits your startup best?",
    type: "choice",
    options: ["EdTech", "HealthTech", "Climate", "FinTech", "Consumer", "Social Impact"]
  },
  { key: "description", label: "Describe the startup in one simple paragraph.", placeholder: "Problem, customer, and your solution direction.", type: "textarea" },
  { key: "inspiredIdea", label: "What inspired this idea?", placeholder: "Tell the story behind the spark.", type: "textarea" },
  { key: "vision", label: "What is the long-term vision?", placeholder: "What could this become in 3 to 5 years?", type: "textarea" }
];

const defaults = {
  modules: {},
  activeModule: 0,
  activeStep: "activity",
  founder: null,
  founderDraft: {},
  founderStep: 0,
  stages: {},
  activeStage: 0,
  journal: [],
  notes: "",
  savedNotes: [],
  scribbles: []
};

let state = loadState();

function loadState() {
  const saved = localStorage.getItem(storageKey);
  return saved ? { ...structuredClone(defaults), ...JSON.parse(saved) } : structuredClone(defaults);
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function moduleDone(moduleId) {
  const item = state.modules[moduleId] || {};
  const mod = modules.find(m => m.id === moduleId);
  if (!mod) return false;
  if (mod.type === "read" || mod.type === "video") return Boolean(item.activityDone);
  if (mod.type === "quiz") {
    const answers = item.quizAnswers || {};
    return Object.keys(answers).length === mod.questions.length && item.quizSubmitted;
  }
  if (mod.type === "survey") return Boolean(item.reflection);
  return false;
}

function stageDone(stageId) {
  const item = state.stages[stageId] || {};
  const stage = stages.find(s => s.id === stageId);
  if (!stage) return false;
  if (stage.type === "read") return Boolean(item.activityDone);
  if (stage.type === "complex_quiz") {
    const sl = item.sliders || {};
    const qr = item.quickReflections || {};
    const an = item.analysis || {};
    const slDone = Object.keys(sl).length === stage.sliders.length;
    const qrDone = Object.keys(qr).length === stage.quickReflections.length && Object.values(qr).every(v => v.trim() !== "");
    const anDone = Object.keys(an).length === stage.analysis.length && Object.values(an).every(v => v.trim() !== "");
    return slDone && qrDone && anDone && item.quizSubmitted;
  }
  return false;
}

function moduleUnlocked(index) {
  return index === 0 || moduleDone(modules[index - 1].id);
}

function stageUnlocked(index) {
  return index === 0 || stageDone(stages[index - 1].id);
}

function mindsetComplete() {
  return modules.every((module) => moduleDone(module.id));
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setView(viewName) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.querySelector(`#${viewName}View`).classList.add("active");
  
  const progressContainer = document.querySelector(".global-progress");
  if (progressContainer) {
    progressContainer.style.display = viewName === "dashboard" ? "none" : "block";
  }
  
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Keep timeline bar + current workspace in sync with the view.
  renderGlobalProgress();
  if (viewName === "mindset") renderModules();
  if (viewName === "venture") renderVenture();
}

function renderDashboard() {
  const ventureCard = document.getElementById("ventureLaunchCard");
  const ventureText = document.getElementById("ventureCardText");
  const ventureButton = document.getElementById("ventureLaunchButton");
  if (!ventureCard) return;

  ventureCard.classList.toggle("locked-launch", !mindsetComplete());
  if (mindsetComplete()) ventureCard.dataset.viewJump = "venture";
  else delete ventureCard.dataset.viewJump;
  ventureText.textContent = mindsetComplete()
    ? "Unlocked. Continue into the founder snapshot and venture stages."
    : "Locked until Mindset Quest is complete.";
  ventureButton.textContent = mindsetComplete() ? "Open venture" : "Locked";
  ventureButton.disabled = !mindsetComplete();
  if (mindsetComplete()) ventureButton.dataset.viewJump = "venture";
  else delete ventureButton.dataset.viewJump;
}

function renderModuleTimeline() {
  const moduleItems = modules.map((module, index) => {
    const unlocked = moduleUnlocked(index);
    return `
      <button class="timeline-item ${index === state.activeModule && !mindsetComplete() ? "active" : ""} ${moduleDone(module.id) ? "done" : ""} ${unlocked ? "" : "locked"}"
        data-module-index="${index}" ${unlocked ? "" : "disabled"}>
        <span class="timeline-dot">${index + 1}</span>
        <span><strong>${module.title}</strong><br>${unlocked ? "Mindset" : "Locked"}</span>
      </button>
    `;
  }).join("");

  document.getElementById("moduleTimeline").innerHTML = `
    <details class="journey-group" open>
      <summary>Mindset Path</summary>
      ${moduleItems}
    </details>
  `;
}

function renderModuleWorkspace() {
  if (!moduleUnlocked(state.activeModule)) state.activeModule = 0;
  const module = modules[state.activeModule];
  const saved = state.modules[module.id] || {};

  let content = "";
  if (module.type === "read" || module.type === "video") {
    let mediaContent = module.type === "video" && module.videoId ? 
      '<div class="video-tile" style="display:block; padding:0; overflow:hidden; border-radius:0.5rem; border:1px solid rgba(0,0,0,0.1); margin-top:1rem;">' +
        '<iframe width="100%" height="315" src="https://www.youtube-nocookie.com/embed/' + module.videoId + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="display:block;" referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
      '</div>' : "";
      
    let linkContent = module.link ? '<p><br><a href="' + module.link + '" target="_blank" style="color:var(--green-700); font-weight:800;">Know more about this topic →</a></p>' : "";

    content = `
      <div class="step-content">
        <div class="step-kicker">Learning Material</div>
        <h3>${module.title}</h3>
        <p style="white-space: pre-wrap;">${module.writeup}</p>
        <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--muted); line-height: 1.55;">
          ${module.keyPoints.map(kp => `<li>${kp}</li>`).join("")}
        </ul>
        ${linkContent}
        ${mediaContent}
        <div class="step-actions dual-action">
          <button class="primary-button" data-complete-activity="${module.id}" ${saved.activityDone ? "disabled" : ""}>
            ${saved.activityDone ? "Completed" : "Mark as complete"}
          </button>
          <button class="secondary-button" data-next-module="${state.activeModule}" ${saved.activityDone ? "" : "disabled"}>
            Continue
          </button>
        </div>
      </div>
    `;
  }

  if (module.type === "quiz") {
    const quizAnswers = saved.quizAnswers || {};
    const total = module.questions.length;
    const answeredCount = Object.keys(quizAnswers).length;
    const isSubmitted = saved.quizSubmitted;

    let actionContent = isSubmitted ? `
      <div class="step-actions">
        <p>Reflection saved successfully!</p>
        <button class="primary-button" data-next-module="${state.activeModule}">Continue</button>
      </div>
    ` : `
      <div class="step-actions">
        <p>Answer all questions to continue.</p>
        <button class="primary-button" data-submit-quiz="${module.id}" ${answeredCount === total ? "" : "disabled"}>Submit Reflection</button>
      </div>
    `;

    content = `
      <div class="step-content">
        <div class="quiz-heading">
          <div>
            <div class="step-kicker">Reflection Quiz</div>
            <h3>${module.title}</h3>
          </div>
        </div>
        <div class="quiz-stack">
          ${module.questions.map((question, questionIndex) => `
            <article class="quiz-card">
              <p class="quiz-number">Question ${questionIndex + 1}</p>
              <h4>${question}</h4>
              <div class="quiz-options">
                ${[1, 2, 3, 4, 5].map((val) => {
                  const labels = {1: "1 — Never", 2: "2 — Rarely", 3: "3 — Sometimes", 4: "4 — Often", 5: "5 — Very Often"};
                  const isSelected = quizAnswers[questionIndex] === val ? "selected" : "";
                  return '<button class="' + isSelected + '" data-quiz="' + module.id + '" data-question="' + questionIndex + '" data-answer="' + val + '">' + labels[val] + '</button>';
                }).join("")}
              </div>
            </article>
          `).join("")}
        </div>
        ${actionContent}
      </div>
    `;
  }

  if (module.type === "survey") {
    content = `
      <div class="step-content">
        <div class="step-kicker">Final Reflection</div>
        <h3>${module.title}</h3>
        <p>${module.survey}</p>
        <textarea data-reflection="${module.id}" placeholder="Write your reflection...">${escapeHtml(saved.reflection || "")}</textarea>
        <div class="step-actions">
          <button class="secondary-button" data-next-module="${state.activeModule}">${moduleDone(module.id) ? "Continue to Venture Trail" : "Save reflection"}</button>
        </div>
      </div>
    `;
  }

  document.getElementById("moduleWorkspace").innerHTML = `
    <div class="workspace-hero module-accent">
      <div>
        <p class="eyebrow">Module 1 Orientation</p>
        <h2>${module.title}</h2>
      </div>
      <span>${moduleDone(module.id) ? "Complete" : "In progress"}</span>
    </div>
    ${content}
  `;
}

function renderModules() {
  renderModuleTimeline();
  renderModuleWorkspace();
}

function renderFounderSurveyCard() {
  const question = surveyQuestions[state.founderStep];
  const currentValue = state.founderDraft[question.key] || "";
  const progress = Math.round(((state.founderStep + 1) / surveyQuestions.length) * 100);
  const input = question.type === "choice"
    ? `<div class="choice-grid">${question.options.map((option) => `
        <button class="${currentValue === option ? "selected" : ""}" data-founder-choice="${escapeHtml(option)}">${option}</button>
      `).join("")}</div>`
    : question.type === "textarea"
      ? `<textarea id="founderAnswer" placeholder="${question.placeholder || ""}">${escapeHtml(currentValue)}</textarea>`
      : `<input id="founderAnswer" placeholder="${question.placeholder || ""}" value="${escapeHtml(currentValue)}" />`;

  return `
    <article class="survey-card">
      <div class="survey-progress"><span style="width:${progress}%"></span></div>
      <p class="eyebrow">Venture unlock survey</p>
      <p class="eyebrow">Question ${state.founderStep + 1} of ${surveyQuestions.length}</p>
      <h2>${question.label}</h2>
      ${input}
      <div class="survey-actions">
        <button class="secondary-button" data-founder-prev ${state.founderStep === 0 ? "disabled" : ""}>Back</button>
        <button class="primary-button" data-founder-next>${state.founderStep === surveyQuestions.length - 1 ? "Unlock trail" : "Next"}</button>
      </div>
    </article>
  `;
}

function renderStageWorkspace() {
  if (!stageUnlocked(state.activeStage)) state.activeStage = 0;
  const stage = stages[state.activeStage];
  const saved = state.stages[stage.id] || {};

  let content = "";

  if (stage.type === "read") {
    let linkContent = "";
    if (stage.link) {
      if (stage.link.includes("youtube.com") || stage.link.includes("youtu.be")) {
        let videoId = "";
        if (stage.link.includes("/shorts/")) {
          videoId = stage.link.split("/shorts/")[1].split("?")[0];
        } else if (stage.link.includes("v=")) {
          videoId = stage.link.split("v=")[1].split("&")[0];
        } else if (stage.link.includes("youtu.be/")) {
          videoId = stage.link.split("youtu.be/")[1].split("?")[0];
        }
        
        if (videoId) {
          linkContent = `<div style="margin: 1.5rem 0; border-radius: 0.75rem; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); width: fit-content;">
            <iframe width="315" height="560" src="https://www.youtube-nocookie.com/embed/${videoId}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="display: block;" referrerpolicy="strict-origin-when-cross-origin"></iframe>
          </div>`;
        } else {
          linkContent = `<p><br><a href="${stage.link}" target="_blank" style="color:var(--green-700); font-weight:800;">Watch Video &rarr;</a></p>`;
        }
      } else {
        linkContent = `<p><br><a href="${stage.link}" target="_blank" style="color:var(--green-700); font-weight:800;">Know more about this topic &rarr;</a></p>`;
      }
    }

    content = `
      <div class="step-content">
        <div class="step-kicker">Learning Material</div>
        <h3>${stage.title}</h3>
        <p style="white-space: pre-wrap;">${stage.writeup}</p>
        <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--muted); line-height: 1.55;">
          ${stage.keyPoints.map(kp => `<li>${kp}</li>`).join("")}
        </ul>
        ${linkContent}
        <div class="step-actions dual-action">
          <button class="primary-button" data-complete-stage-activity="${stage.id}" ${saved.activityDone ? "disabled" : ""}>
            ${saved.activityDone ? "Completed" : "Mark as complete"}
          </button>
          <button class="secondary-button" data-next-stage="${state.activeStage}" ${saved.activityDone ? "" : "disabled"}>
            Continue
          </button>
        </div>
      </div>
    `;
  }

  if (stage.type === "complex_quiz") {
    const sl = saved.sliders || {};
    const qr = saved.quickReflections || {};
    const an = saved.analysis || {};
    
    const slDone = Object.keys(sl).length === stage.sliders.length;
    const qrDone = Object.keys(qr).length === stage.quickReflections.length && Object.values(qr).every(v => v.trim() !== "");
    const anDone = Object.keys(an).length === stage.analysis.length && Object.values(an).every(v => v.trim() !== "");
    const canSubmit = slDone && qrDone && anDone;

    const scaleLabels = {
      confidence: {1: "1 &mdash; Not Confident", 2: "2", 3: "3", 4: "4", 5: "5 &mdash; Very Confident"},
      importance: {1: "1 &mdash; Not Important", 2: "2", 3: "3", 4: "4", 5: "5 &mdash; Extremely Important"},
      interest: {1: "1 &mdash; Not Interested", 2: "2", 3: "3", 4: "4", 5: "5 &mdash; Highly Interested"},
      agreement: {1: "1 &mdash; Strongly Disagree", 2: "2", 3: "3", 4: "4", 5: "5 &mdash; Strongly Agree"},
      likelihood: {1: "1 &mdash; Not Likely", 2: "2", 3: "3", 4: "4", 5: "5 &mdash; Highly Likely"},
      frequency: {1: "1 &mdash; Never", 2: "2", 3: "3", 4: "4", 5: "5 &mdash; Very Often"},
      awareness: {1: "1 &mdash; Not Aware", 2: "2", 3: "3", 4: "4", 5: "5 &mdash; Highly Aware"}
    };

    let actionContent = saved.quizSubmitted ? `
      <div class="step-actions">
        <p>Reflection saved successfully!</p>
        <button class="primary-button" data-next-stage="${state.activeStage}">Continue</button>
      </div>
    ` : `
      <div class="step-actions" style="border-top: 1px solid var(--border); padding-top: 1.5rem; margin-top: 2rem;">
        <p>Complete all sections to continue.</p>
        <button class="primary-button" data-submit-stage-quiz="${stage.id}" ${canSubmit ? "" : "disabled"}>Submit Reflection</button>
      </div>
    `;

    content = `
      <div class="step-content">
        <div class="step-kicker">Reflection &amp; Assessment</div>
        
        <h3 style="margin-bottom:1rem;">1. Slider Questions</h3>
        <div class="quiz-stack">
          ${stage.sliders.map((question, qIdx) => {
            const labels = scaleLabels[question.type] || scaleLabels.confidence;
            return `
              <article class="quiz-card">
                <p class="quiz-number">Question ${qIdx + 1}</p>
                <h4>${question.q}</h4>
                <div class="quiz-options">
                  ${[1, 2, 3, 4, 5].map(val => {
                    const isSelected = sl[qIdx] === val ? "selected" : "";
                    return '<button class="' + isSelected + '" data-stage-slider="' + stage.id + '" data-question="' + qIdx + '" data-answer="' + val + '">' + labels[val] + '</button>';
                  }).join("")}
                </div>
              </article>
            `;
          }).join("")}
        </div>

        <h3 style="margin:2rem 0 1rem;">2. Quick Reflection</h3>
        <div style="display:flex; flex-direction:column; gap:1rem;">
          ${stage.quickReflections.map((prompt, pIdx) => `
            <div>
              <p style="font-weight:600; margin-bottom:0.25rem;">${prompt}</p>
              <input type="text" data-stage-quick="${stage.id}" data-index="${pIdx}" value="${escapeHtml(qr[pIdx] || "")}" placeholder="Your answer..." style="width:100%; padding:0.75rem; border-radius:0.5rem; border:1px solid var(--border);" />
            </div>
          `).join("")}
        </div>

        <h3 style="margin:2rem 0 1rem;">3. Analyze &amp; Think</h3>
        <div style="display:flex; flex-direction:column; gap:1.5rem;">
          ${stage.analysis.map((prompt, aIdx) => `
            <div>
              <p style="font-weight:600; margin-bottom:0.25rem;">${prompt}</p>
              <textarea data-stage-analysis="${stage.id}" data-index="${aIdx}" placeholder="Analyze and elaborate..." style="width:100%; min-height:80px; padding:0.75rem; border-radius:0.5rem; border:1px solid var(--border);">${escapeHtml(an[aIdx] || "")}</textarea>
            </div>
          `).join("")}
        </div>

        ${actionContent}
      </div>
    `;
  }

  document.getElementById("ventureWorkspace").innerHTML = `
    <div class="workspace-hero stage-accent">
      <div>
        <p class="eyebrow">Module 2 Problem Discovery</p>
        <h2>${stage.title}</h2>
      </div>
      <span>${stageDone(stage.id) ? "Complete" : "In progress"}</span>
    </div>
    ${content}
  `;
}

function renderVenture() {
  const surveyMount = document.getElementById("ventureSurveyMount");
  const journeyMount = document.getElementById("ventureJourneyMount");
  if (!surveyMount || !journeyMount) return;

  if (!mindsetComplete()) {
    surveyMount.innerHTML = `
      <article class="survey-card">
        <p class="eyebrow">Locked</p>
        <h2>Complete Mindset Quest first.</h2>
        <p>Venture Trail opens only after all Mindset modules are complete.</p>
      </article>
    `;
    journeyMount.classList.add("hidden");
    return;
  }

  if (!state.founder) {
    surveyMount.classList.remove("hidden");
    journeyMount.classList.add("hidden");
    surveyMount.innerHTML = renderFounderSurveyCard();
    return;
  }

  document.getElementById("ventureTitle").textContent = state.founder.ventureName || "Venture Trail";
  document.getElementById("ventureSubtitle").textContent = "Complete each venture stage to unlock the next founder action.";
  surveyMount.classList.add("hidden");
  journeyMount.classList.remove("hidden");
  renderVentureTimeline();
  renderStageWorkspace();
}

function renderVentureTimeline() {
  const mindsetItems = modules.map((module, index) => `
    <button class="timeline-item done" data-view-jump="mindset" data-module-index="${index}">
      <span class="timeline-dot">${index + 1}</span>
      <span><strong>${module.title}</strong><br>Completed</span>
    </button>
  `).join("");

  const ventureItems = stages.map((stage, index) => `
    <button class="timeline-item ${index === state.activeStage ? "active" : ""} ${stageDone(stage.id) ? "done" : ""} ${stageUnlocked(index) ? "" : "locked"}"
      data-stage-index="${index}" ${stageUnlocked(index) ? "" : "disabled"}>
      <span class="timeline-dot">${index + 1}</span>
      <span><strong>${stage.title}</strong><br>${stageUnlocked(index) ? "Venture" : "Locked"}</span>
    </button>
  `).join("");

  document.getElementById("ventureTimeline").innerHTML = `
    <details class="journey-group">
      <summary>Mindset Path</summary>
      ${mindsetItems}
    </details>
    <details class="journey-group" open>
      <summary>Venture Trail</summary>
      ${ventureItems}
    </details>
  `;
}

function renderJournal() {
  document.getElementById("savedNotesList").innerHTML = state.savedNotes.length
    ? state.savedNotes.map((note) => `
      <article class="mini-note">
        <p class="eyebrow">${note.date}</p>
        <p>${escapeHtml(note.text)}</p>
      </article>
    `).join("")
    : "<p>No saved quick notes yet.</p>";

  document.getElementById("scribbleList").innerHTML = state.scribbles.length
    ? state.scribbles.map((scribble) => `
      <article class="scribble-card">
        <p class="eyebrow">${scribble.date}</p>
        <img src="${scribble.image}" alt="Saved scribble" />
      </article>
    `).join("")
    : "<p>No scribbles saved yet.</p>";

  document.getElementById("journalList").innerHTML = state.journal.length
    ? state.journal.map((entry) => `
      <article class="journal-entry">
        <p class="eyebrow">${entry.date}</p>
        <h3>${escapeHtml(entry.title)}</h3>
        <p>${escapeHtml(entry.body)}</p>
      </article>
    `).join("")
    : `<article class="journal-entry"><h3>No journal entries yet</h3><p>Start with a short day-one note about your venture idea or learning goal.</p></article>`;
}

function renderMentor() {
  document.getElementById("mentorGrid").innerHTML = mentorComments.map((comment) => `
    <article class="mentor-card">
      <p class="eyebrow">${comment.focus}</p>
      <h3>${comment.name}</h3>
      <p>${comment.comment}</p>
    </article>
  `).join("");
}

function renderProfile() {
  const completedModules = modules.filter((module) => moduleDone(module.id)).length;
  const completedStages = stages.filter((stage) => stageDone(stage.id)).length;
  const details = state.founder || {
    founderName: "Not added yet",
    ventureName: "Locked",
    sector: "Complete Venture Trail survey",
    description: "Founder snapshot will appear here.",
    inspiredIdea: "Founder inspiration will appear here.",
    vision: "Long-term vision will appear here."
  };

  document.getElementById("profileName").textContent = details.founderName || "Young Founder";
  document.getElementById("profileMeta").textContent = state.founder ? `${details.ventureName} - ${details.sector}` : "GITAM student founder";
  document.getElementById("profileMindset").textContent = completedModules;
  document.getElementById("profileStages").textContent = completedStages;
  document.getElementById("profileEntries").textContent = state.journal.length;
  document.getElementById("founderDetails").innerHTML = `
    <dt>Founder</dt><dd>${escapeHtml(details.founderName)}</dd>
    <dt>Venture</dt><dd>${escapeHtml(details.ventureName)}</dd>
    <dt>Sector</dt><dd>${escapeHtml(details.sector)}</dd>
    <dt>Description</dt><dd>${escapeHtml(details.description)}</dd>
    <dt>Inspired idea</dt><dd>${escapeHtml(details.inspiredIdea)}</dd>
    <dt>Vision</dt><dd>${escapeHtml(details.vision)}</dd>
  `;

  const reflections = [
    ...modules.map((module) => ({ title: module.title, text: state.modules[module.id]?.reflection })),
    ...stages.map((stage) => ({ title: stage.title, text: state.stages[stage.id]?.update }))
  ].filter((item) => item.text);

  document.getElementById("surveyDetails").innerHTML = reflections.length
    ? reflections.map((item) => `<p><strong>${item.title}:</strong> ${escapeHtml(item.text)}</p>`).join("")
    : "<p>No survey reflections yet. Complete module surveys or venture updates to populate this section.</p>";
}

function renderGlobalProgress() {
  const completedModules = modules.filter((module) => moduleDone(module.id)).length;
  const completedStages = stages.filter((stage) => stageDone(stage.id)).length;
  const total = modules.length + stages.length;
  const currentTotalCompleted = completedModules + completedStages;
  
  // Base percentage on how many are completed. 
  // If we want the bar to reach the active node, we could calculate based on active index.
  // We'll calculate progress up to the furthest unlocked/completed point.
  // Actually, calculating percentage based on the active node looks better for a timeline.
  const currentView = document.querySelector(".view.active")?.id;
  let activeGlobalIndex;
  if (currentView === "mindsetView") {
    activeGlobalIndex = state.activeModule;
  } else if (currentView === "ventureView") {
    activeGlobalIndex = modules.length + state.activeStage;
  } else {
    // On dashboard / other pages: highlight the last completed node.
    activeGlobalIndex = currentTotalCompleted === 0
      ? 0
      : Math.min(total - 1, currentTotalCompleted - 1);
  }

  activeGlobalIndex = Math.max(0, Math.min(total - 1, activeGlobalIndex));
  const percentage = total > 1 ? (activeGlobalIndex / (total - 1)) * 100 : 0;
  
  const progressBar = document.getElementById("globalProgressBar");
  if (progressBar) {
    progressBar.style.width = `${percentage}%`;
  }
  
  const progressNodes = document.getElementById("globalProgressNodes");
  if (progressNodes) {
    const combinedTimeline = [
      ...modules.map((m, i) => ({
        ...m,
        globalIndex: i,
        isModule: true,
        active: currentView === "mindsetView" && state.activeModule === i,
        done: moduleDone(m.id),
        unlocked: moduleUnlocked(i)
      })),
      ...stages.map((s, i) => ({
        ...s,
        globalIndex: modules.length + i,
        isModule: false,
        active: currentView === "ventureView" && state.activeStage === i,
        done: stageDone(s.id),
        unlocked: stageUnlocked(i)
      }))
    ];

    progressNodes.innerHTML = combinedTimeline.map((item, idx) => {
      let classes = "global-node";
      if (idx === 0 || idx === modules.length) classes += " major-node";
      if (item.done) classes += " done";
      if (item.active) classes += " active";
      if (!item.unlocked) classes += " locked";
      
      const tooltip = escapeHtml(item.title);
      
      return `<div class="${classes}" data-timeline-jump="${item.isModule ? 'module' : 'stage'}" data-index="${item.isModule ? item.globalIndex : item.globalIndex - modules.length}">
        <div class="node-tooltip">${tooltip}</div>
      </div>`;
    }).join("");
  }
  
  const progressContainer = document.querySelector(".global-progress");
  const dashboardView = document.getElementById("dashboardView");
  if (progressContainer && dashboardView) {
    progressContainer.style.display = dashboardView.classList.contains("active") ? "none" : "block";
  }
}

function renderAll() {
  renderGlobalProgress();
  renderDashboard();
  renderModules();
  renderVenture();
  renderJournal();
  renderMentor();
  renderProfile();
  document.getElementById("globalNotes").value = state.notes;
}

function saveFounderCurrentAnswer() {
  const question = surveyQuestions[state.founderStep];
  const input = document.getElementById("founderAnswer");
  if (input) state.founderDraft[question.key] = input.value.trim();
  return Boolean(state.founderDraft[question.key]);
}

document.addEventListener("click", (event) => {
  const jumpButton = event.target.closest("[data-view-jump]");
  const navButton = event.target.closest("[data-view]");
  const moduleButton = event.target.closest("[data-module-index]");
  const stepButton = event.target.closest("[data-module-step]");
  const activityButton = event.target.closest("[data-complete-activity]");
  const quizButton = event.target.closest("[data-quiz]");
  const submitQuizButton = event.target.closest("[data-submit-quiz]");
  const continueSurveyButton = event.target.closest("[data-continue-survey]");
  const nextModuleButton = event.target.closest("[data-next-module]");
  const founderChoice = event.target.closest("[data-founder-choice]");
  const founderNext = event.target.closest("[data-founder-next]");
  const founderPrev = event.target.closest("[data-founder-prev]");
  const founderStart = event.target.closest("[data-founder-start]");
  const stageButton = event.target.closest("[data-stage-index]");
  const stageActivityButton = event.target.closest("[data-complete-stage-activity]");
  const nextStageButton = event.target.closest("[data-next-stage]");

  const timelineNode = event.target.closest("[data-timeline-jump]");

  if (timelineNode) {
    if (timelineNode.classList.contains("locked")) return;
    const type = timelineNode.dataset.timelineJump;
    const index = Number(timelineNode.dataset.index);
    if (type === "module") {
      state.activeModule = index;
      setView("mindset");
    } else {
      state.activeStage = index;
      setView("venture");
    }
  }

  if (jumpButton) setView(jumpButton.dataset.viewJump);
  if (navButton) setView(navButton.dataset.view);
  if (founderStart) renderAll();

  if (moduleButton) {
    state.activeModule = Number(moduleButton.dataset.moduleIndex);
    saveState();
    renderModules();
  }

  if (activityButton) {
    const id = activityButton.dataset.completeActivity;
    state.modules[id] = { ...state.modules[id], activityDone: true };
    saveState();
    renderAll();
  }

  if (quizButton) {
    const module = modules.find((item) => item.id === quizButton.dataset.quiz);
    const questionIndex = Number(quizButton.dataset.question);
    const answer = Number(quizButton.dataset.answer);
    state.modules[module.id] = {
      ...state.modules[module.id],
      quizAnswers: {
        ...(state.modules[module.id]?.quizAnswers || {}),
        [questionIndex]: answer
      }
    };
    saveState();
    renderAll();
  }

  if (submitQuizButton) {
    const id = submitQuizButton.dataset.submitQuiz;
    state.modules[id] = { ...state.modules[id], quizSubmitted: true };
    saveState();
    renderAll();
  }

  if (nextModuleButton) {
    if (state.activeModule === modules.length - 1 && mindsetComplete()) {
      saveState();
      renderAll();
      setView("venture");
      return;
    }
    state.activeModule = Math.min(state.activeModule + 1, modules.length - 1);
    saveState();
    renderAll();
  }

  if (founderChoice) {
    const question = surveyQuestions[state.founderStep];
    state.founderDraft[question.key] = founderChoice.dataset.founderChoice;
    saveState();
    renderAll();
  }

  if (founderPrev) {
    saveFounderCurrentAnswer();
    state.founderStep = Math.max(0, state.founderStep - 1);
    saveState();
    renderAll();
  }

  if (founderNext) {
    if (!saveFounderCurrentAnswer()) return;
    if (state.founderStep === surveyQuestions.length - 1) {
      state.founder = { ...state.founderDraft };
      state.founderStep = 0;
    } else {
      state.founderStep += 1;
    }
    saveState();
    renderAll();
  }

  if (stageButton) {
    state.activeStage = Number(stageButton.dataset.stageIndex);
    saveState();
    renderVenture();
  }

  if (stageActivityButton) {
    const id = stageActivityButton.dataset.completeStageActivity;
    state.stages[id] = { ...state.stages[id], activityDone: true };
    saveState();
    renderAll();
  }

  if (nextStageButton) {
    state.activeStage = Math.min(state.activeStage + 1, stages.length - 1);
    saveState();
    renderAll();
  }

  if (event.target.matches("[data-stage-slider]")) {
    const btn = event.target;
    const stageId = btn.dataset.stageSlider;
    const qIdx = Number(btn.dataset.question);
    const val = Number(btn.dataset.answer);
    state.stages[stageId] = state.stages[stageId] || {};
    state.stages[stageId].sliders = { ...(state.stages[stageId].sliders || {}), [qIdx]: val };
    saveState();
    renderAll();
  }

  if (event.target.closest("[data-submit-stage-quiz]")) {
    const id = event.target.closest("[data-submit-stage-quiz]").dataset.submitStageQuiz;
    state.stages[id] = { ...state.stages[id], quizSubmitted: true };
    saveState();
    renderAll();
  }

  if (nextStageButton) {
    const stage = stages[state.activeStage];
    if (!stageDone(stage.id)) return;
    state.activeStage = Math.min(state.activeStage + 1, stages.length - 1);
    saveState();
    renderAll();
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-reflection]")) {
    const id = event.target.dataset.reflection;
    state.modules[id] = { ...state.modules[id], reflection: event.target.value.trim() };
    saveState();
    renderDashboard();
    renderProfile();
  }

  if (event.target.matches("[data-stage-quick]")) {
    const id = event.target.dataset.stageQuick;
    const idx = event.target.dataset.index;
    state.stages[id] = state.stages[id] || {};
    state.stages[id].quickReflections = { ...(state.stages[id].quickReflections || {}), [idx]: event.target.value };
    saveState();
    const btn = document.querySelector(`[data-submit-stage-quiz="${id}"]`);
    if (btn) btn.disabled = !stageDone(id);
  }

  if (event.target.matches("[data-stage-analysis]")) {
    const id = event.target.dataset.stageAnalysis;
    const idx = event.target.dataset.index;
    state.stages[id] = state.stages[id] || {};
    state.stages[id].analysis = { ...(state.stages[id].analysis || {}), [idx]: event.target.value };
    saveState();
    const btn = document.querySelector(`[data-submit-stage-quiz="${id}"]`);
    if (btn) btn.disabled = !stageDone(id);
  }

  if (event.target.id === "globalNotes") {
    state.notes = event.target.value;
    saveState();
  }

  if (event.target.id === "founderAnswer") {
    const question = surveyQuestions[state.founderStep];
    state.founderDraft[question.key] = event.target.value.trim();
    saveState();
  }
});

document.getElementById("journalForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  state.journal.unshift({
    title: formData.get("title"),
    body: formData.get("body"),
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
  });
  event.currentTarget.reset();
  saveState();
  renderAll();
});

document.getElementById("openNotes").addEventListener("click", () => {
  document.getElementById("notesDrawer").classList.add("open");
  document.getElementById("notesDrawer").setAttribute("aria-hidden", "false");
});

document.getElementById("closeNotes").addEventListener("click", () => {
  document.getElementById("notesDrawer").classList.remove("open");
  document.getElementById("notesDrawer").setAttribute("aria-hidden", "true");
});

document.getElementById("saveNote").addEventListener("click", () => {
  const text = document.getElementById("globalNotes").value.trim();
  if (!text) return;
  state.savedNotes.unshift({
    text,
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
  });
  state.notes = "";
  saveState();
  renderAll();
});

document.getElementById("openMentor").addEventListener("click", () => {
  document.getElementById("mentorPop").classList.add("open");
  document.getElementById("mentorPop").setAttribute("aria-hidden", "false");
});

document.getElementById("closeMentor").addEventListener("click", () => {
  document.getElementById("mentorPop").classList.remove("open");
  document.getElementById("mentorPop").setAttribute("aria-hidden", "true");
});

document.getElementById("resetDemo").addEventListener("click", () => {
  state = structuredClone(defaults);
  saveState();
  renderAll();
  setView("dashboard");
});

renderAll();

const canvas = document.getElementById("scribbleCanvas");
const context = canvas.getContext("2d");
let drawing = false;

function getCanvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const source = event.touches ? event.touches[0] : event;
  return {
    x: (source.clientX - rect.left) * (canvas.width / rect.width),
    y: (source.clientY - rect.top) * (canvas.height / rect.height)
  };
}

function startDrawing(event) {
  drawing = true;
  const point = getCanvasPoint(event);
  context.beginPath();
  context.moveTo(point.x, point.y);
}

function draw(event) {
  if (!drawing) return;
  event.preventDefault();
  const point = getCanvasPoint(event);
  context.lineWidth = 4;
  context.lineCap = "round";
  context.strokeStyle = "#007367";
  context.lineTo(point.x, point.y);
  context.stroke();
}

function stopDrawing() {
  drawing = false;
}

canvas.addEventListener("mousedown", startDrawing);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("mouseleave", stopDrawing);
canvas.addEventListener("touchstart", startDrawing, { passive: false });
canvas.addEventListener("touchmove", draw, { passive: false });
canvas.addEventListener("touchend", stopDrawing);

document.getElementById("clearScribble").addEventListener("click", () => {
  context.clearRect(0, 0, canvas.width, canvas.height);
});

document.getElementById("saveScribble").addEventListener("click", () => {
  state.scribbles.unshift({
    image: canvas.toDataURL("image/png"),
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
  });
  context.clearRect(0, 0, canvas.width, canvas.height);
  saveState();
  renderJournal();
});
