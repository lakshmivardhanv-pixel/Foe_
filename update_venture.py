import re
import json

with open("app.js", "r", encoding="utf-8") as f:
    code = f.read()

new_stages = """const stages = [
  {
    id: "2.1",
    type: "read",
    title: "2.1 Understanding User Pain Points & Building Empathy",
    writeup: "Every successful startup begins with understanding a real human problem. Before building apps, websites, or businesses, entrepreneurs first learn to observe people, understand their struggles, and identify what truly frustrates them. These frustrations are called pain points.\\n\\nA pain point can be something that wastes time, creates confusion, causes stress, or makes everyday life inconvenient. Most people experience these frustrations daily but ignore them. Entrepreneurs notice them carefully and ask, “Why does this problem still exist?”\\n\\nExamples of Everyday Pain Points\\n• Students struggling to organize notes and assignment deadlines across multiple platforms\\n• Long waiting times and difficulty booking appointments in hospitals or clinics\\n• People facing confusion and delays while using public transportation or ticketing systems\\n\\nThink of it like this:\\n“A doctor cannot prescribe medicine without understanding the patient’s pain.”\\nSimilarly, entrepreneurs cannot build meaningful solutions without understanding users deeply.\\n\\nThis is where empathy becomes important. Empathy means seeing problems from another person’s perspective instead of making assumptions. Great innovators observe behaviors, listen carefully, and understand emotions before thinking about solutions.",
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
    writeup: "Industries around the world are changing rapidly because of technology, social behavior, and global challenges. Artificial Intelligence, sustainability, creator economy, healthcare innovation, and digital learning are reshaping the future. These changes create new opportunities for entrepreneurs and innovators.\\n\\nHowever, not every trend becomes the right opportunity for everyone. The most meaningful ventures happen when personal interests, real-world problems, and industry opportunities come together.\\n\\nExamples of Passion & Industry Alignment\\n• A student interested in fitness exploring health-tech or wellness solutions\\n• Someone passionate about environmental issues working on sustainability or climate-tech ideas\\n• A student interested in education identifying gaps in learning platforms or student productivity tools\\n\\nPassion matters because entrepreneurship involves challenges, failures, and continuous learning. People who genuinely care about the problem stay motivated longer and think more creatively.\\n\\nAnalogy\\n“Building a startup without passion is like running a marathon without knowing why you started.”",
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
    writeup: "“Most failed startups were solutions searching for problems.”\\nOne of the biggest mistakes young innovators make is building something exciting without checking whether people actually need it. Many students immediately think about apps, AI tools, or features before understanding the real problem.\\n\\nSuccessful entrepreneurs focus deeply on understanding:\\n• Why the problem exists\\n• Who experiences it most\\n• How often it occurs\\n• Why existing solutions fail\\n\\nThis mindset is called falling in love with the problem, not the solution.\\n\\nExamples of Problem-First Thinking\\n• Food delivery startups succeeded because people wanted convenience and time-saving options\\n• Online payment platforms grew because users wanted faster and simpler transactions\\n• Learning platforms became popular because students needed flexible and accessible education\\n\\nTrigger Thought\\n“People rarely care about your idea. They care about whether their problem disappears.”\\nWhen entrepreneurs deeply understand problems, better solutions naturally emerge.",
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
    writeup: "“If you solve the wrong problem perfectly, the solution still fails.”\\nNot every problem is worth solving. Some problems are temporary, low-impact, or not important enough for users to care about. Entrepreneurs must learn how to identify problems that create meaningful impact and long-term value.\\n\\nA problem becomes worth solving when it is frequent, painful, affects many people, and is not solved effectively by existing options. However, understanding only the surface problem is not enough — innovators must identify the root cause behind it.\\n\\nExamples of Root Cause Thinking\\n• Students missing deadlines because assignments are spread across multiple platforms\\n• Traffic congestion caused not only by vehicles, but also poor route planning and signal management\\n• Users abandoning apps because of confusing navigation and complicated onboarding experiences\\n\\nAnalogy\\n“Treating symptoms without finding the root cause is like repainting a wall without fixing the crack underneath.”\\n\\nSimple Root Cause Techniques\\n• Asking “Why?” repeatedly (5 Whys Method)\\n• Observing user behavior\\n• Conducting short interviews\\n• Identifying repeated patterns in complaints",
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
];"""

new_stage_done = """function stageDone(stageId) {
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
}"""

new_render_stage_workspace = """function renderStageWorkspace() {
  if (!stageUnlocked(state.activeStage)) state.activeStage = 0;
  const stage = stages[state.activeStage];
  const saved = state.stages[stage.id] || {};

  let content = "";

  if (stage.type === "read") {
    let linkContent = stage.link ? `<p><br><a href="${stage.link}" target="_blank" style="color:var(--blue-700); font-weight:800;">Know more about this topic &rarr;</a></p>` : "";

    content = `
      <div class="step-content">
        <div class="step-kicker">Learning Material</div>
        <h3>${stage.title}</h3>
        <p style="white-space: pre-wrap;">${stage.writeup}</p>
        <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--muted); line-height: 1.55;">
          ${stage.keyPoints.map(kp => `<li>${kp}</li>`).join("")}
        </ul>
        ${linkContent}
        <div class="step-actions">
          <button class="primary-button" data-complete-stage-activity="${stage.id}">${saved.activityDone ? "Completed" : "Mark as complete"}</button>
          ${saved.activityDone ? `<button class="secondary-button" data-next-stage="${state.activeStage}">Continue</button>` : ""}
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
}"""

new_click_listeners = """  if (stageButton) {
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
  }"""

new_input_listeners = """  if (event.target.matches("[data-reflection]")) {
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
    renderVenture();
  }

  if (event.target.matches("[data-stage-analysis]")) {
    const id = event.target.dataset.stageAnalysis;
    const idx = event.target.dataset.index;
    state.stages[id] = state.stages[id] || {};
    state.stages[id].analysis = { ...(state.stages[id].analysis || {}), [idx]: event.target.value };
    saveState();
    renderVenture();
  }"""

# Replacements
code = re.sub(r'const stages = \[[^\]]*\];', new_stages, code, count=1, flags=re.DOTALL)
code = re.sub(r'function stageDone\(stageId\) \{[\s\S]*?\}', new_stage_done, code, count=1, flags=re.DOTALL)
code = re.sub(r'function renderStageWorkspace\(\) \{[\s\S]*?  `;\n\}', new_render_stage_workspace, code, count=1, flags=re.DOTALL)
code = re.sub(r'  if \(stageButton\) \{[\s\S]*?    renderAll\(\);\n  \}', new_click_listeners, code, count=1, flags=re.DOTALL)
code = re.sub(r'  if \(event\.target\.matches\("\[data-reflection\]"\)\) \{[\s\S]*?    if \(continueButton\) continueButton\.disabled = !stageDone\(id\);\n  \}', new_input_listeners, code, count=1, flags=re.DOTALL)

with open("app.js", "w", encoding="utf-8") as f:
    f.write(code)
print("done")
