import re

with open("app.js", "r", encoding="utf-8") as f:
    code = f.read()

# I will replace all writeup: "..." with writeup: `...` where it spans multiple lines.
# Actually, the easiest way is just to redefine the whole stages array correctly.

new_stages = r"""const stages = [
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
];"""

code = re.sub(r'const stages = \[\s*\{\s*id: "2\.1",[\s\S]*?\}\s*\];', new_stages, code, count=1)

with open("app.js", "w", encoding="utf-8") as f:
    f.write(code)
print("done")
