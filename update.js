const fs = require('fs');
let code = fs.readFileSync('app.js', 'utf8');

const newModules = `const modules = [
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
];`;

const newChecks = `function moduleDone(moduleId) {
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
  return Boolean(state.stages[stageId]?.activityDone && state.stages[stageId]?.update);
}

function moduleUnlocked(index) {
  return index === 0 || moduleDone(modules[index - 1].id);
}

function stageUnlocked(index) {
  return index === 0 || stageDone(stages[index - 1].id);
}

function mindsetComplete() {
  return modules.every((module) => moduleDone(module.id));
}`;

const newRender = `function renderModuleWorkspace() {
  if (!moduleUnlocked(state.activeModule)) state.activeModule = 0;
  const module = modules[state.activeModule];
  const saved = state.modules[module.id] || {};

  let content = "";
  if (module.type === "read" || module.type === "video") {
    let mediaContent = module.type === "video" && module.videoId ? 
      '<div class="video-tile" style="display:block; padding:0; overflow:hidden; border-radius:0.5rem; border:1px solid rgba(0,0,0,0.1); margin-top:1rem;">' +
        '<iframe width="100%" height="315" src="https://www.youtube.com/embed/' + module.videoId + '" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="display:block;"></iframe>' +
      '</div>' : "";
      
    let linkContent = module.link ? '<p><br><a href="' + module.link + '" target="_blank" style="color:var(--green-700); font-weight:800;">Know more about this topic →</a></p>' : "";

    content = \`
      <div class="step-content">
        <div class="step-kicker">Learning Material</div>
        <h3>\${module.title}</h3>
        <p style="white-space: pre-wrap;">\${module.writeup}</p>
        <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--muted); line-height: 1.55;">
          \${module.keyPoints.map(kp => \`<li>\${kp}</li>\`).join("")}
        </ul>
        \${linkContent}
        \${mediaContent}
        <div class="step-actions">
          <button class="primary-button" data-complete-activity="\${module.id}">\${saved.activityDone ? "Completed" : "Mark as complete"}</button>
          \${saved.activityDone ? \`<button class="secondary-button" data-next-module="\${state.activeModule}">Continue</button>\` : ""}
        </div>
      </div>
    \`;
  }

  if (module.type === "quiz") {
    const quizAnswers = saved.quizAnswers || {};
    const total = module.questions.length;
    const answeredCount = Object.keys(quizAnswers).length;
    const isSubmitted = saved.quizSubmitted;

    let actionContent = isSubmitted ? \`
      <div class="step-actions">
        <p>Reflection saved successfully!</p>
        <button class="primary-button" data-next-module="\${state.activeModule}">Continue</button>
      </div>
    \` : \`
      <div class="step-actions">
        <p>Answer all questions to continue.</p>
        <button class="primary-button" data-submit-quiz="\${module.id}" \${answeredCount === total ? "" : "disabled"}>Submit Reflection</button>
      </div>
    \`;

    content = \`
      <div class="step-content">
        <div class="quiz-heading">
          <div>
            <div class="step-kicker">Reflection Quiz</div>
            <h3>\${module.title}</h3>
          </div>
        </div>
        <div class="quiz-stack">
          \${module.questions.map((question, questionIndex) => \`
            <article class="quiz-card">
              <p class="quiz-number">Question \${questionIndex + 1}</p>
              <h4>\${question}</h4>
              <div class="quiz-options">
                \${[1, 2, 3, 4, 5].map((val) => {
                  const labels = {1: "1 — Never", 2: "2 — Rarely", 3: "3 — Sometimes", 4: "4 — Often", 5: "5 — Very Often"};
                  const isSelected = quizAnswers[questionIndex] === val ? "selected" : "";
                  return '<button class="' + isSelected + '" data-quiz="' + module.id + '" data-question="' + questionIndex + '" data-answer="' + val + '">' + labels[val] + '</button>';
                }).join("")}
              </div>
            </article>
          \`).join("")}
        </div>
        \${actionContent}
      </div>
    \`;
  }

  if (module.type === "survey") {
    content = \`
      <div class="step-content">
        <div class="step-kicker">Final Reflection</div>
        <h3>\${module.title}</h3>
        <p>\${module.survey}</p>
        <textarea data-reflection="\${module.id}" placeholder="Write your reflection...">\${escapeHtml(saved.reflection || "")}</textarea>
        <div class="step-actions">
          <button class="secondary-button" data-next-module="\${state.activeModule}">\${moduleDone(module.id) ? "Continue to Venture Trail" : "Save reflection"}</button>
        </div>
      </div>
    \`;
  }

  document.getElementById("moduleWorkspace").innerHTML = \`
    <div class="workspace-hero module-accent">
      <div>
        <p class="eyebrow">Module 1 Orientation</p>
        <h2>\${module.title}</h2>
      </div>
      <span>\${moduleDone(module.id) ? "Complete" : "In progress"}</span>
    </div>
    \${content}
  \`;
}`;

const newListeners = `  if (moduleButton) {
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
  }`;

// 1. Replace modules
code = code.replace(/const modules = \[[\\s\\S]*?\\n\];/, newModules);

// 2. Replace checks
code = code.replace(/function moduleDone[\\s\\S]*?mindsetComplete\(\) \{[\\s\\S]*?\}/, newChecks);

// 3. Replace renderModuleWorkspace
code = code.replace(/function renderModuleWorkspace\(\) \{[\\s\\S]*?  \`;\\n\}/, newRender);

// 4. Replace listeners
code = code.replace(/  if \(moduleButton\) \{[\s\S]*?    renderAll\(\);\n  \}/, newListeners);

fs.writeFileSync('app.js', code);
console.log('done');
