// Course map: chapters, steps and milestones.
window.COURSE = [
 { id:"c1", n:1, title:"Foundations: How AI Thinks", icon:"🧠", weeks:"Weeks 1–2",
   goal:"Explain what an LLM is, how it's built, what it can't do, and what drives its cost.",
   badge:{ name:"Foundations Badge", icon:"🧠" },
   steps:[
    {lesson:"l1"},{lesson:"l2"},{lesson:"l3"},{lesson:"l4"},
    {lesson:"t1"},{lesson:"t2"},{lesson:"t3"},
    {t:"Generative AI for Everyone", u:"https://www.coursera.org/learn/generative-ai-for-everyone", n:"Andrew Ng, Coursera · about 6 hours", kind:"Course", cost:"Free to audit"},
    {t:"AI Fluency: Framework & Foundations", u:"https://anthropic.skilljar.com/ai-fluency-framework-foundations", n:"Anthropic Academy · certificate included · 3–4 hours", kind:"Course", cost:"Free"},
    {t:"Mission: one-page “AI explained for our clients” note", n:"Tokens, hallucination and cost, in your own words", kind:"Mission"}
   ]},
 { id:"c2", n:2, title:"Knowledge: RAG, Vectors & Memory", icon:"📚", weeks:"Weeks 3–4",
   goal:"Understand how company data gets into AI, and when a custom model is worth it (almost never).",
   badge:{ name:"Knowledge Badge", icon:"📚" },
   steps:[
    {lesson:"l5"},{lesson:"l6"},{lesson:"l7"},{lesson:"l8"},
    {t:"Vector Databases: from Embeddings to Applications", u:"https://www.deeplearning.ai/short-courses/vector-databases-embeddings-applications/", n:"DeepLearning.AI × Weaviate · about 1 hour", kind:"Course", cost:"Free"},
    {t:"LangChain: Chat with Your Data", u:"https://www.deeplearning.ai/short-courses/langchain-chat-with-your-data/", n:"The full RAG pipeline · about 1 hour", kind:"Course", cost:"Free"},
    {t:"Finetuning Large Language Models (first 2 lessons)", u:"https://www.deeplearning.ai/short-courses/finetuning-large-language-models/", n:"“Why finetune” and “Where finetuning fits in”", kind:"Course", cost:"Free"},
    {t:"Long-Term Agentic Memory With LangGraph", u:"https://www.deeplearning.ai/short-courses/long-term-agentic-memory-with-langgraph/", n:"Optional · how agents remember across sessions", kind:"Course", cost:"Free"},
    {t:"Mission: draw a RAG diagram for a real estate client", n:"Brochures, price lists and FAQs go in; a WhatsApp lead bot answers", kind:"Mission"}
   ]},
 { id:"c3", n:3, title:"Agents, Tools & MCP", icon:"🤖", weeks:"Weeks 5–6",
   goal:"Explain how AI moves from answering to doing work, and what makes that safe.",
   badge:{ name:"Agent Builder Badge", icon:"🤖" },
   steps:[
    {lesson:"t4"},{lesson:"l9"},{lesson:"l10"},{lesson:"l11"},{lesson:"l12"},
    {t:"Agentic AI", u:"https://www.deeplearning.ai/courses/agentic-ai/", n:"Andrew Ng · watch videos, skip labs · Module 1 matters most", kind:"Course", cost:"Free to audit"},
    {t:"Introduction to Model Context Protocol (opening lessons)", u:"https://anthropic.skilljar.com/introduction-to-model-context-protocol", n:"Anthropic Academy · “Introducing MCP” and “MCP clients”", kind:"Course", cost:"Free"},
    {t:"Governing AI Agents", u:"https://www.deeplearning.ai/short-courses/governing-ai-agents/", n:"Lifecycle, risk, security, observability · about 1.5 hours", kind:"Course", cost:"Free"},
    {t:"Mission: map Atlas onto the agent patterns", n:"Who plans, who uses tools, where a human approves", kind:"Mission"}
   ]},
 { id:"c4", n:4, title:"Enterprise Readiness", icon:"🏢", weeks:"Weeks 7–8",
   goal:"Answer what a CTO, CIO or CFO will ask, and build a working demo.",
   badge:{ name:"Enterprise Badge", icon:"🏢" },
   steps:[
    {lesson:"t5"},{lesson:"l13"},{lesson:"l14"},{lesson:"l15"},{lesson:"l16"},
    {t:"Evaluating AI Agents (first lessons)", u:"https://www.deeplearning.ai/short-courses/evaluating-ai-agents/", n:"How evaluating AI differs from software testing", kind:"Course", cost:"Free"},
    {t:"Mission: build a no-code RAG demo in a Claude Project", u:"https://support.claude.com/en/articles/9519177-add-content-to-projects", n:"Upload a brochure, payment plan and FAQs; add sales-advisor instructions", kind:"Mission", cost:"Free"},
    {t:"Mission: test the demo with 20 real buyer questions", n:"Right, wrong or made up — your first eval", kind:"Mission"},
    {t:"Mission: write a one-page case study", n:"Use the template in lesson 20", kind:"Mission"}
   ]},
 { id:"c5", n:5, title:"Data Skills: SQL & Python", icon:"🧮", weeks:"Alongside", always:true,
   goal:"Read code and query data — not engineer pipelines. 1–2 hours a week alongside other chapters.",
   badge:{ name:"Data Badge", icon:"🧮" },
   steps:[
    {lesson:"l17"},{lesson:"l18"},
    {t:"Databases and SQL for Data Science with Python", u:"https://www.coursera.org/learn/sql-data-science", n:"IBM · SELECT, filters, GROUP BY, joins", kind:"Course", cost:"Free to audit"},
    {t:"Python for Data Science, AI & Development (modules 1–3)", u:"https://www.coursera.org/learn/python-for-applied-data-science-ai", n:"IBM · data types, lists, dictionaries, loops", kind:"Course", cost:"Free to audit"},
    {t:"Finish Digital Transformation Using AI/ML with Google Cloud", n:"Already in your Coursera app", kind:"Course", cost:"Free to audit"}
   ]},
 { id:"c6", n:6, title:"Certify & Sell", icon:"🏆", weeks:"Weeks 9–11",
   goal:"Turn the learning into a credential and client-ready proof.",
   badge:{ name:"Transformation Lead Badge", icon:"🏆" },
   steps:[
    {lesson:"l19"},{lesson:"l20"},
    {t:"Generative AI Leader learning path (5 courses)", u:"https://www.skills.google/paths/1951", n:"Google Skills", kind:"Course", cost:"Free"},
    {t:"Book and pass the Generative AI Leader exam", u:"https://cloud.google.com/blog/topics/training-certifications/new-google-cloud-certification-in-generative-ai/", n:"$99 · 90 minutes · ask if PIXL can get a partner voucher", kind:"Cert", cost:"Paid"},
    {t:"Mission: package 2–3 case studies (Atlas, Meta ads agent, RAG demo)", n:"Before-and-after numbers on one page each", kind:"Mission"},
    {t:"Mission: update LinkedIn headline, certifications and featured case", kind:"Mission"},
    {t:"MIT xPRO AI for Senior Executives", u:"https://xpro.mit.edu/courses/course-v1:xPRO+AISE+R1/", n:"Optional · 6–7 months · $27,000", kind:"Course", cost:"Paid"},
    {t:"Stanford GSB executive education AI programs", u:"https://www.gsb.stanford.edu/index.php/node/631266", n:"Optional · includes Digital Transformation in the Age of AI", kind:"Course", cost:"Paid"}
   ]}
];

window.XP = { lesson:20, quiz:10, video:15, course:40, mission:30, boss:100 };
window.LEVELS = [
 {xp:0, name:"Curious"}, {xp:150, name:"Explorer"}, {xp:400, name:"Practitioner"},
 {xp:800, name:"Builder"}, {xp:1300, name:"Strategist"}, {xp:2000, name:"Architect"}, {xp:2800, name:"AI Transformation Lead"}
];
window.EXTRA_BADGES = [
 {id:"first", name:"First Step", icon:"👣", desc:"Complete your first lesson"},
 {id:"quiz20", name:"Quiz Whiz", icon:"🎯", desc:"Answer 20 practice questions right"},
 {id:"quiz60", name:"Sharpshooter", icon:"🏹", desc:"Answer 60 practice questions right"},
 {id:"video5", name:"Binge Learner", icon:"🎬", desc:"Watch 5 videos"},
 {id:"streak3", name:"On a Roll", icon:"🔥", desc:"3-day streak"},
 {id:"streak7", name:"Unstoppable", icon:"⚡", desc:"7-day streak"},
 {id:"half", name:"Halfway There", icon:"🌗", desc:"Finish half of all steps"},
 {id:"all", name:"Graduate", icon:"🎓", desc:"Finish every step"}
];
