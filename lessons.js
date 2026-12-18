// Lessons written by Claude for the AI Transformation Leader learning path.
// Each lesson: id, title, mins, html (body), check (self-check Q&A pairs).
window.LESSONS = {

l1: { title: "What an LLM actually is", mins: 8, html: `
<p>A large language model (LLM) is a program trained to do one thing: <b>predict the next piece of text</b>. It read a huge amount of writing during training and learned the patterns of language, facts, reasoning and style that appear in it.</p>
<p>When you ask it a question, it doesn't look anything up. It writes the answer one piece at a time, each time choosing what is most likely to come next given everything before it. That simple loop, at enormous scale, is what produces summaries, code, ad copy and analysis.</p>
<h4>Three things that follow from this</h4>
<ul>
<li><b>It's not a database.</b> It can't guarantee a fact is right, because it generates text rather than retrieving it. This is why grounding (lesson 6) matters.</li>
<li><b>It's a generalist.</b> The same model can write a WhatsApp reply, classify a lead and draft a media plan. You steer it with instructions, not new software.</li>
<li><b>It sounds confident either way.</b> Fluent text is not the same as correct text. Every business use needs a way to check outputs.</li>
</ul>
<h4>Models you'll hear about</h4>
<p>The main families are Anthropic's Claude, OpenAI's GPT, Google's Gemini, and open-weight models such as Meta's Llama or Mistral, which a company can host itself. Each family comes in sizes: big models are smarter but slower and costlier; small ones are fast and cheap.</p>
<h4>How to say it to a client</h4>
<blockquote>"Think of it as a very well-read new hire who writes fast and never gets tired, but who will occasionally state something wrong with total confidence. Our job is to give it the right documents, clear instructions and a reviewer."</blockquote>`,
check: [
 ["Why can an LLM state a wrong fact confidently?", "Because it generates the most likely next text instead of retrieving verified facts. Fluency and accuracy are separate."],
 ["What's the trade-off between big and small models?", "Big models reason better but cost more and respond slower; small models are cheap and fast, good for simple, high-volume tasks."]
]},

l2: { title: "Tokens, context window and cost", mins: 8, html: `
<p>LLMs don't read words; they read <b>tokens</b>, chunks of text. In English a token is roughly three-quarters of a word, so 1,000 words is about 1,300 tokens. Many other languages, Arabic included, often use more tokens per word, which makes them costlier to process.</p>
<h4>Why tokens matter commercially</h4>
<ul>
<li><b>Pricing is per token.</b> Providers charge per million tokens, with a separate (usually higher) price for output than for input.</li>
<li><b>Cost per task is the real metric.</b> Estimate tokens in (instructions + documents + question) and tokens out (the answer), multiply by price, then multiply by monthly volume.</li>
</ul>
<h4>The context window</h4>
<p>The context window is how much text the model can consider at once: instructions, conversation history, pasted documents and its own answer. Think of it as the model's working memory for a single request. Modern windows hold hundreds of pages, but stuffing everything in is slower, costlier and can make answers less focused. That's why RAG (lesson 6) retrieves only the relevant pages.</p>
<h4>A quick worked example</h4>
<p>A lead-reply bot reads a 2,000-token brief and a 200-token customer message, and writes a 300-token reply. That's 2,200 input and 300 output tokens per conversation. At 10,000 conversations a month, you multiply by the model's price to get a monthly bill, then compare it with the staff hours it saves.</p>
<h4>How to say it to a client</h4>
<blockquote>"We pay per word read and written. So we design the system to read only what it needs, and we use a smaller model wherever a smaller one is good enough."</blockquote>`,
check: [
 ["Roughly how many tokens are 750 English words?", "About 1,000 tokens."],
 ["Why not put every company document into the context window?", "It's slower and costlier, and focus drops. Retrieve only the relevant pieces instead (RAG)."]
]},

l3: { title: "Hallucination, temperature and knowledge cutoff", mins: 7, html: `
<h4>Hallucination</h4>
<p>A hallucination is a confident answer that is wrong or made up, such as an invented price, policy or statistic. It happens because the model generates plausible text even when it doesn't know the answer.</p>
<p><b>How teams reduce it:</b></p>
<ul>
<li>Ground answers in real documents (RAG) and instruct the model to answer only from them.</li>
<li>Allow "I don't know" and route to a human.</li>
<li>Ask for the source of each claim and check it.</li>
<li>Test with real questions before launch (evals, lesson 13).</li>
</ul>
<h4>Temperature</h4>
<p>Temperature controls randomness. Low temperature gives more consistent, predictable answers: right for facts, classification and data extraction. Higher temperature gives more variety: useful for brainstorming headlines or creative concepts.</p>
<h4>Knowledge cutoff</h4>
<p>A model only knows what was in its training data, which stops at a cutoff date. It won't know this month's prices, a new launch or recent regulation unless you give it that information or connect it to search.</p>
<h4>For a real estate example</h4>
<p>A property chatbot that answers from memory might invent a payment plan. The same bot, given the official price list and told "answer only from these documents; if unsure, offer a call with an agent," becomes safe enough to deploy.</p>`,
check: [
 ["Name two ways to reduce hallucinations.", "Ground answers in documents (RAG), allow 'I don't know' with human handoff, require sources, and test with evals."],
 ["What temperature suits extracting lead details from a form?", "Low, because you want consistent, predictable output."]
]},

l4: { title: "Prompting and model choice for business", mins: 9, html: `
<p>A prompt is the instruction you give the model. In business systems there are usually two layers: a <b>system prompt</b> (standing instructions that set role, rules and tone) and the <b>user message</b> (the specific request).</p>
<h4>A reliable prompt structure</h4>
<ol>
<li><b>Role:</b> "You are a senior performance marketing analyst for a Dubai developer."</li>
<li><b>Context:</b> the audience, the brand, the data or documents.</li>
<li><b>Task:</b> exactly what to produce.</li>
<li><b>Constraints:</b> length, tone, what not to do.</li>
<li><b>Format:</b> table, bullets, JSON, a specific template.</li>
<li><b>Examples:</b> one or two good outputs. Examples often improve results more than extra instructions.</li>
</ol>
<h4>Iterate like a campaign</h4>
<p>Treat prompts like ad creative: test, compare, keep the winner. Save prompts that work as templates the team can reuse.</p>
<h4>Choosing a model</h4>
<ul>
<li><b>Hard reasoning, strategy, long documents:</b> a top-tier model.</li>
<li><b>High-volume simple tasks</b> (tagging leads, short replies, extraction): a small, cheap model.</li>
<li><b>Data must stay in-house:</b> a cloud provider's private deployment, or an open-weight model the company hosts.</li>
</ul>
<p>Many production systems use more than one model: a small one routes and filters, a big one handles the hard cases.</p>`,
check: [
 ["What are the six parts of a reliable prompt?", "Role, context, task, constraints, format, examples."],
 ["When would you use two models in one system?", "When a cheap model can handle most simple requests and route the hard ones to a stronger, costlier model."]
]},

l5: { title: "Embeddings and vector databases", mins: 8, html: `
<p>An <b>embedding</b> turns a piece of text into a list of numbers that captures its meaning. Texts with similar meaning get similar numbers, even if they share no words. "Two-bedroom flat near the metro" and "2BR apartment close to public transport" land close together.</p>
<h4>An analogy</h4>
<p>Imagine every sentence placed on a giant map where distance equals difference in meaning. Embeddings are the coordinates. Searching becomes "find the points nearest to my question."</p>
<h4>Vector databases</h4>
<p>A vector database stores these embeddings and finds the nearest ones quickly, even among millions. Common names: Pinecone, Weaviate, Qdrant, Chroma, and pgvector (an add-on to the Postgres database many companies already run).</p>
<h4>What it enables</h4>
<ul>
<li><b>Semantic search:</b> find the right brochure page or policy by meaning, not keyword.</li>
<li><b>RAG:</b> fetch relevant passages to feed the LLM (next lesson).</li>
<li><b>Recommendations and matching:</b> similar properties, similar customers, duplicate leads.</li>
<li><b>Long-term memory</b> for assistants (lesson 7).</li>
</ul>
<h4>What a client should decide</h4>
<p>Usually not which database, but what content goes in, who keeps it updated, and who is allowed to see which documents.</p>`,
check: [
 ["What does an embedding represent?", "The meaning of a piece of text, as a list of numbers, so similar meanings sit close together."],
 ["Give one marketing use of a vector database besides RAG.", "Finding similar properties or customers, de-duplicating leads, or semantic search over creative and brand assets."]
]},

l6: { title: "RAG step by step", mins: 10, html: `
<p><b>Retrieval-augmented generation (RAG)</b> means the AI looks up relevant company documents first, then writes its answer from them. It's the most common enterprise AI pattern because it gives the model current, private knowledge without retraining it.</p>
<h4>The pipeline</h4>
<ol>
<li><b>Collect</b> the sources: brochures, price lists, FAQs, policies, CRM notes.</li>
<li><b>Chunk</b> them into passages (a paragraph or a section).</li>
<li><b>Embed</b> each chunk and <b>store</b> it in a vector database.</li>
<li><b>Retrieve:</b> when a question arrives, embed it and fetch the most similar chunks.</li>
<li><b>Generate:</b> send the question plus those chunks to the LLM with the instruction "answer only from these passages and cite them."</li>
</ol>
<h4>Where RAG goes wrong</h4>
<ul>
<li><b>Bad sources:</b> outdated price lists produce confident wrong answers.</li>
<li><b>Bad chunking:</b> a payment plan split across two chunks gets half-retrieved.</li>
<li><b>Wrong retrieval:</b> the right page exists but isn't fetched. Fixes include better chunking, hybrid keyword + meaning search, and re-ranking.</li>
<li><b>Access control:</b> a sales bot must not retrieve internal margin sheets.</li>
</ul>
<h4>When RAG is the right answer</h4>
<p>Whenever the problem is "the AI needs to know our stuff": support bots, sales assistants, internal knowledge search, proposal drafting from past work.</p>
<h4>How to say it to a client</h4>
<blockquote>"We don't teach the model your business. We give it a well-organised library and make it quote from the library every time."</blockquote>`,
check: [
 ["List the five RAG steps.", "Collect, chunk, embed and store, retrieve, generate."],
 ["A RAG bot gives an old price. What's the likely cause?", "Outdated source documents in the library; content freshness and ownership need fixing."]
]},

l7: { title: "Memory in AI systems", mins: 6, html: `
<p>Out of the box, each request to an LLM starts fresh. "Memory" is something the system around the model provides.</p>
<h4>Three kinds of memory</h4>
<ul>
<li><b>Short-term (context):</b> the current conversation, sent along with each new message. Limited by the context window.</li>
<li><b>Session summaries:</b> when a conversation gets long, the system summarises earlier parts to save space.</li>
<li><b>Long-term memory:</b> facts saved outside the model (often in a database or vector store) and pulled back when relevant, such as "client prefers Arabic creatives" or "budget cap AED 50k per month."</li>
</ul>
<h4>Why it matters for agents</h4>
<p>An account-management agent that remembers past decisions, client preferences and what was tested last month behaves like a colleague rather than a temp who starts over each day.</p>
<h4>Questions a CIO will ask</h4>
<ul>
<li>What exactly is stored, and where?</li>
<li>Can a user see, correct or delete what's remembered?</li>
<li>Is one client's memory kept separate from another's?</li>
</ul>`,
check: [
 ["Where does long-term memory live?", "Outside the model, in a database or vector store, retrieved when relevant."],
 ["Name one governance question about AI memory.", "What's stored and where; whether users can view or delete it; whether clients' memories are separated."]
]},

l8: { title: "Do you need a custom LLM?", mins: 8, html: `
<p>Clients often ask for "our own AI model." Usually what they need is cheaper and faster. Climb this ladder and stop at the first rung that works:</p>
<ol>
<li><b>Better prompting:</b> clear instructions and examples. Cost: hours.</li>
<li><b>RAG:</b> give the model the company's knowledge. Cost: weeks.</li>
<li><b>Tools and integrations:</b> let it read the CRM, query data, send drafts for approval. Cost: weeks.</li>
<li><b>Fine-tuning:</b> further train an existing model on examples to lock in a style, format or narrow skill at high volume. Cost: needs hundreds to thousands of quality examples, plus retraining when things change.</li>
<li><b>Training a model from scratch:</b> almost never sensible outside a handful of tech companies. Cost: very large.</li>
</ol>
<h4>When fine-tuning makes sense</h4>
<ul>
<li>A very consistent output format or brand voice at large volume.</li>
<li>Making a small, cheap model perform like a bigger one on one narrow task.</li>
</ul>
<h4>When it doesn't</h4>
<p>For teaching facts. Facts change; fine-tuned facts go stale and can still be hallucinated. Use RAG for knowledge.</p>
<h4>How to say it to a client</h4>
<blockquote>"Fine-tuning teaches behaviour; RAG supplies knowledge. You mostly need knowledge, so we start there and only fine-tune if testing proves we must."</blockquote>`,
check: [
 ["What's the right tool for teaching an AI your current price list?", "RAG, not fine-tuning, because prices change and must be retrieved fresh."],
 ["Give one good reason to fine-tune.", "Locking in a consistent format or voice at high volume, or making a small model match a larger one on a narrow task."]
]},

l9: { title: "From chatbot to agent: tool use", mins: 8, html: `
<p>A chatbot answers. An <b>agent</b> takes actions. The bridge is <b>tool use</b> (also called function calling): the model is told which tools exist and decides when to call them.</p>
<h4>How a tool call works</h4>
<ol>
<li>The developer describes tools: "get_lead(phone)", "check_unit_availability(project, bedrooms)", "book_viewing(date)".</li>
<li>A user asks: "Is there a 2-bed available at Tessera, and can I see it Saturday?"</li>
<li>The model replies not with text but with a request: call check_unit_availability with project=Tessera, bedrooms=2.</li>
<li>The system runs the tool and returns the result to the model.</li>
<li>The model calls book_viewing, then writes the final reply.</li>
</ol>
<p>The model never touches systems directly. Your software decides which tools exist and runs them, which is where security and approvals live.</p>
<h4>An agent is a loop</h4>
<p>Think, act with a tool, observe the result, repeat until done. More autonomy means more steps without a human, which raises both value and risk.</p>
<h4>Marketing examples</h4>
<ul>
<li>Pull yesterday's Meta and Google spend, spot anomalies, draft a Slack summary.</li>
<li>Qualify a WhatsApp lead, update the CRM, book a call.</li>
<li>Generate ad variations, check them against brand rules, queue them for approval.</li>
</ul>`,
check: [
 ["Who actually executes a tool call: the model or the software?", "The software. The model only requests it, which is where permissions and approvals are enforced."],
 ["Describe the agent loop in four words.", "Think, act, observe, repeat."]
]},

l10: { title: "Agent design patterns", mins: 8, html: `
<p>Most agent systems combine four patterns (popularised in Andrew Ng's Agentic AI course):</p>
<ul>
<li><b>Reflection:</b> the model reviews and improves its own output. Example: draft ad copy, critique it against the brief, revise.</li>
<li><b>Tool use:</b> calling APIs, databases, search or code (lesson 9).</li>
<li><b>Planning:</b> breaking a goal into steps before acting. Example: "audit this account" becomes pull data, check tracking, review structure, compare benchmarks, write findings.</li>
<li><b>Multi-agent collaboration:</b> several specialised agents, each with its own role and tools, coordinated by a manager agent.</li>
</ul>
<h4>Mapping it to Atlas</h4>
<p>A multi-agent marketing system typically has a master or orchestrator that plans, account-manager agents that hold client context, and specialists (creative, bidding, reporting) that use tools. Reflection shows up as review steps; a human approves spend changes. Being able to draw this map is a strong client asset.</p>
<h4>Design advice</h4>
<ul>
<li>Start with a fixed workflow and add autonomy only where it pays.</li>
<li>Fewer, well-defined agents beat many vague ones.</li>
<li>Log every step so humans can see why something happened.</li>
</ul>`,
check: [
 ["Name the four agentic design patterns.", "Reflection, tool use, planning, multi-agent collaboration."],
 ["Why start with a fixed workflow before full autonomy?", "It's more predictable, easier to test and safer; autonomy is added only where it clearly adds value."]
]},

l11: { title: "MCP explained", mins: 7, html: `
<p>The <b>Model Context Protocol (MCP)</b> is an open standard, introduced by Anthropic, for connecting AI applications to tools and data. The common analogy: <b>USB-C for AI</b>. Instead of building a custom connector between every AI app and every system, each system exposes one MCP server, and any MCP-compatible AI app can use it.</p>
<h4>The parts</h4>
<ul>
<li><b>MCP client:</b> lives inside the AI app (Claude, an IDE, a company assistant).</li>
<li><b>MCP server:</b> wraps a system such as Google Drive, a CRM, Meta Ads or a database.</li>
<li>Servers offer three kinds of things: <b>tools</b> (actions the model can call), <b>resources</b> (data the app can read) and <b>prompts</b> (ready-made templates for users).</li>
</ul>
<h4>Why enterprises care</h4>
<ul>
<li>Build an integration once, reuse it across AI tools and vendors.</li>
<li>Central place to control permissions and log access.</li>
<li>A growing ecosystem of ready-made servers for common software.</li>
</ul>
<h4>What to watch</h4>
<p>Each server is a door into a system. Companies need to vet which servers are allowed, what permissions they get, and how credentials are stored.</p>
<h4>How to say it to a client</h4>
<blockquote>"MCP lets us plug your systems into AI once, in a standard way, so you're not locked into one vendor's custom integration."</blockquote>`,
check: [
 ["What are the three things an MCP server can offer?", "Tools, resources and prompts."],
 ["Why is MCP compared to USB-C?", "One standard connector replaces many custom ones between AI apps and systems."]
]},

l12: { title: "Guardrails and human-in-the-loop", mins: 7, html: `
<p>The question every executive asks: "What stops it doing something stupid?" The answer is layers of guardrails.</p>
<h4>Levels of autonomy</h4>
<ol>
<li><b>Suggest:</b> AI drafts, a human does everything.</li>
<li><b>Approve:</b> AI prepares the action, a human clicks approve (e.g. budget changes, sending to clients).</li>
<li><b>Act and report:</b> AI acts within limits and reports (e.g. pausing an ad with CPL 3x target).</li>
<li><b>Fully autonomous:</b> rare, only for low-risk, reversible tasks.</li>
</ol>
<h4>Common guardrails</h4>
<ul>
<li><b>Hard limits:</b> max budget change per day, allowed accounts, blocked actions.</li>
<li><b>Least privilege:</b> read-only access unless writing is essential.</li>
<li><b>Input checks:</b> defend against prompt injection, where text in an email or web page tries to hijack the agent.</li>
<li><b>Output checks:</b> brand-safety, compliance, PII filters before anything is sent.</li>
<li><b>Audit logs:</b> every action, input and decision recorded.</li>
<li><b>Kill switch:</b> one place to stop the system.</li>
</ul>
<p>A good rule: the more irreversible or expensive the action, the more human approval it needs.</p>`,
check: [
 ["What is prompt injection?", "Hidden or malicious instructions in content the AI reads (emails, web pages, files) that try to make it act against its instructions."],
 ["Which autonomy level fits 'increase daily budget by 40%'?", "Approve: the AI prepares it, a human signs off, because it's costly."]
]},

l13: { title: "Evals: proving it works", mins: 8, html: `
<p>An <b>eval</b> is a repeatable test of an AI system's quality. Without evals, "it seems good" is the only evidence, and that doesn't survive a CFO.</p>
<h4>How to build a simple eval</h4>
<ol>
<li><b>Golden set:</b> 30 to 200 real inputs (customer questions, briefs, leads) with the correct or acceptable answer.</li>
<li><b>Criteria:</b> accuracy, groundedness (answer supported by sources), tone, format, safety, and "knew when to hand off."</li>
<li><b>Scoring:</b> exact checks where possible (right price, right unit), human ratings or an LLM-as-judge with a clear rubric for the rest.</li>
<li><b>Baseline:</b> score the current process (or the first version).</li>
<li><b>Re-run</b> after every change of prompt, model or data, so improvements don't quietly break something else.</li>
</ol>
<h4>In production</h4>
<ul>
<li>Sample real conversations weekly for human review.</li>
<li>Track handoff rate, user ratings, complaints and conversion.</li>
<li>Watch costs and response times alongside quality.</li>
</ul>
<h4>How to say it to a client</h4>
<blockquote>"Before launch we'll agree what 'good' means, test against 100 real questions, and only go live when it passes. Then we keep measuring."</blockquote>`,
check: [
 ["What is a golden set?", "A collection of real inputs with known good answers used to score the system repeatedly."],
 ["Why re-run evals after changing the model or prompt?", "To catch regressions, where a fix in one area quietly breaks another."]
]},

l14: { title: "Data privacy, security and governance", mins: 9, html: `
<p>This is where enterprise deals are won or lost. You don't need to be a lawyer, but you need the right questions.</p>
<h4>Questions to answer for every project</h4>
<ul>
<li><b>Where does the data go?</b> Which provider, which region, and whether data leaves the country.</li>
<li><b>Is data used for training?</b> Business and enterprise plans from major providers typically don't train on customer data by default, but always confirm in the contract.</li>
<li><b>How long is it kept?</b> Retention periods and deletion options.</li>
<li><b>Who can access what?</b> Role-based access, especially for RAG over internal documents.</li>
<li><b>Personal data:</b> what customer information the AI sees, and whether it can be masked.</li>
</ul>
<h4>Regulation to be aware of</h4>
<p>In the UAE, the federal Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) applies, and free zones such as DIFC and ADGM have their own data rules. Clients with EU customers also face GDPR and the EU AI Act. Always have the client's legal or compliance team confirm what applies.</p>
<h4>Security risks specific to AI</h4>
<ul>
<li>Prompt injection and data leakage through tools.</li>
<li>Over-permissioned agents and stored credentials.</li>
<li>Employees pasting confidential data into unapproved consumer AI tools ("shadow AI"), which an approved company tool helps prevent.</li>
</ul>
<h4>Governance basics</h4>
<p>An AI usage policy, an approved tools list, a named owner per AI system, and a review process before new use cases go live.</p>`,
check: [
 ["Name three data questions to ask for any AI project.", "Where data goes, whether it's used for training, how long it's kept, who can access it, and how personal data is handled."],
 ["What is 'shadow AI'?", "Employees using unapproved AI tools with company data, outside IT and compliance oversight."]
]},

l15: { title: "Cost, build vs buy, and ROI", mins: 9, html: `
<h4>Three ways to get an AI capability</h4>
<ul>
<li><b>Buy:</b> an off-the-shelf tool (e.g. a chatbot platform, Claude or ChatGPT for business, Gemini in Workspace). Fastest, least custom.</li>
<li><b>Build on a platform:</b> use cloud AI platforms such as Google Vertex AI, AWS Bedrock, Azure AI or Anthropic's API to build something tailored. Moderate speed, high fit.</li>
<li><b>Partner:</b> an agency or integrator builds and runs it. Fast to start, ongoing cost and dependency.</li>
</ul>
<p>Rule of thumb: buy for common needs (writing, meeting notes, search), build where the workflow is your competitive edge, partner when you lack the team.</p>
<h4>Total cost includes more than model fees</h4>
<p>Model usage, platform and hosting, integration build, data preparation, testing and evals, change management and training, and ongoing maintenance. Model fees are often the smallest line.</p>
<h4>A simple ROI frame</h4>
<ol>
<li><b>Baseline:</b> hours per task, cost per hour, volume, error rate, revenue impact (e.g. lead response time).</li>
<li><b>After:</b> the same metrics in the pilot.</li>
<li><b>Value:</b> hours saved x cost + revenue uplift + error cost avoided.</li>
<li><b>ROI:</b> (value minus total cost) divided by total cost.</li>
</ol>
<h4>Example</h4>
<p>If AI drafts first replies for 8,000 leads a month and saves 3 minutes each, that's 400 hours a month. Faster response also tends to lift conversion, which is often worth more than the time saved. Measure both.</p>`,
check: [
 ["When should a company build rather than buy?", "When the workflow is a competitive edge and off-the-shelf tools don't fit."],
 ["Why are model fees often the smallest cost?", "Integration, data prep, testing, training people and maintenance usually cost more."]
]},

l16: { title: "Selecting use cases and running a pilot", mins: 9, html: `
<h4>Finding use cases</h4>
<p>Interview teams and list tasks that are repetitive, text-heavy, rules-based or slow. Score each on <b>value</b> (time, revenue, risk reduced) and <b>feasibility</b> (data available, low risk, easy to integrate). Start with high value, high feasibility.</p>
<p>Typical first wins in marketing and sales: lead qualification and first replies, reporting and anomaly alerts, creative variations with brand checks, proposal and brief drafting, knowledge search for sales teams.</p>
<h4>Discovery questions</h4>
<ul>
<li>What does this task cost today in time, money and errors?</li>
<li>What data and systems does it touch? Who owns them?</li>
<li>What would "good" look like in numbers?</li>
<li>What must never go wrong?</li>
</ul>
<h4>A 6 to 8 week pilot</h4>
<ol>
<li><b>Weeks 1 to 2:</b> scope, baseline metrics, success criteria, data access.</li>
<li><b>Weeks 3 to 5:</b> build the simplest working version; build the eval set.</li>
<li><b>Weeks 6 to 7:</b> run with real users, human approval on.</li>
<li><b>Week 8:</b> measure against the baseline; decide scale, fix or stop.</li>
</ol>
<h4>Why pilots fail</h4>
<p>No baseline, vague success criteria, no business owner, data access delays, and no plan for training the people who'll use it. Adoption is usually harder than the technology.</p>`,
check: [
 ["What two axes help prioritise AI use cases?", "Value and feasibility."],
 ["Name two common reasons pilots fail.", "No baseline or success criteria, no business owner, slow data access, poor adoption planning."]
]},

l17: { title: "SQL in 30 minutes for marketers", mins: 12, html: `
<p>SQL is how you ask a database questions. Imagine a table <code>campaigns</code> with columns: date, platform, campaign, spend, leads.</p>
<h4>The five commands that cover most needs</h4>
<pre>-- 1. See data
SELECT date, platform, spend, leads
FROM campaigns
LIMIT 10;

-- 2. Filter
SELECT * FROM campaigns
WHERE platform = 'Meta' AND date &gt;= '2026-12-01';

-- 3. Summarise by group
SELECT platform, SUM(spend) AS spend, SUM(leads) AS leads,
       SUM(spend) / SUM(leads) AS cpl
FROM campaigns
GROUP BY platform;

-- 4. Sort
SELECT campaign, SUM(leads) AS leads
FROM campaigns
GROUP BY campaign
ORDER BY leads DESC;

-- 5. Join two tables (leads from CRM)
SELECT c.campaign, COUNT(k.lead_id) AS qualified
FROM campaigns c
JOIN crm_leads k ON k.campaign = c.campaign
WHERE k.status = 'Qualified'
GROUP BY c.campaign;</pre>
<h4>Why this matters for AI work</h4>
<ul>
<li>Most AI analytics and agents query data with SQL behind the scenes. Reading it lets you check their work.</li>
<li>Many tools now write SQL from plain English. Your job is to sanity-check the logic: right filters, right join, right date range.</li>
</ul>`,
check: [
 ["Which command calculates totals per platform?", "GROUP BY, combined with SUM()."],
 ["What does a JOIN do?", "Combines rows from two tables that share a key, such as campaign name."]
]},

l18: { title: "Reading Python without writing it", mins: 10, html: `
<p>You don't need to write Python. You need to read it well enough to follow course notebooks and talk to developers.</p>
<h4>The building blocks</h4>
<pre># Variables hold values
budget = 50000
platform = "Meta"

# Lists hold several items in order
platforms = ["Meta", "Google", "TikTok"]

# Dictionaries hold labelled values
lead = {"name": "Sara", "budget": 2000000, "bedrooms": 2}
print(lead["bedrooms"])   # 2

# Loops repeat for each item
for p in platforms:
    print(p)

# If/else makes decisions
if lead["budget"] &gt; 1500000:
    tier = "premium"
else:
    tier = "standard"

# Functions are reusable steps
def cpl(spend, leads):
    return spend / leads</pre>
<h4>What a typical AI call looks like</h4>
<pre>response = client.messages.create(
    model="a-model-name",
    max_tokens=500,
    system="You are a real estate sales assistant.",
    messages=[{"role": "user", "content": "Any 2-beds under 2M?"}],
)
print(response.content)</pre>
<p>Read it as: pick a model, cap the answer length, set standing instructions, send the user's message, print the reply. Almost every LLM course notebook is a variation of this.</p>`,
check: [
 ["What's the difference between a list and a dictionary?", "A list is an ordered set of items; a dictionary stores values under labels (keys)."],
 ["In an LLM API call, what does the system message do?", "Sets standing instructions such as role, rules and tone."]
]},

l19: { title: "Google Generative AI Leader exam prep", mins: 8, html: `
<p>The exam tests business understanding of generative AI and Google Cloud's offerings, not coding. It costs $99 and takes 90 minutes.</p>
<h4>How to prepare</h4>
<ol>
<li>Complete Google's free 5-course learning path: Beyond the Chatbot; Unlock Foundational Concepts; Navigate the Landscape; Gen AI Apps: Transform Your Work; Gen AI Agents: Transform Your Organization.</li>
<li>Read the official exam guide on Google Cloud's certification page for the current domains and weightings.</li>
<li>Learn Google's product names and what each is for: Gemini models, Vertex AI (the build platform), Gemini for Google Workspace, NotebookLM, agents and agent-building tools.</li>
<li>Do the sample questions, then explain each answer out loud in one sentence.</li>
</ol>
<h4>Concepts from this path that carry straight over</h4>
<ul>
<li>Foundation models, prompting, temperature and hallucination (lessons 1 to 4).</li>
<li>Grounding and RAG (lessons 5 to 6).</li>
<li>Agents and tool use (lessons 9 to 10).</li>
<li>Responsible AI, privacy and governance (lessons 12 and 14).</li>
<li>Business strategy, use cases and ROI (lessons 15 to 16).</li>
</ul>
<h4>Exam technique</h4>
<p>Scenario questions usually reward the answer that is lowest-risk, grounded in company data, keeps a human in the loop for sensitive steps, and matches the simplest Google product that solves the problem.</p>`,
check: [
 ["What is Vertex AI for?", "It's Google Cloud's platform for building, deploying and managing AI models and applications."],
 ["What kind of answer do scenario questions usually reward?", "The lowest-risk, grounded, human-in-the-loop option using the simplest suitable product."]
]},

l20: { title: "Case study template and your pitch", mins: 7, html: `
<h4>One-page case study template</h4>
<ol>
<li><b>Client and context:</b> industry, size, the business goal.</li>
<li><b>Problem:</b> the costly or slow task, with a number (e.g. "leads waited 6 hours for a first reply").</li>
<li><b>Solution:</b> what was built, in plain words, plus one simple diagram.</li>
<li><b>Safeguards:</b> human approvals, data handling, evals.</li>
<li><b>Results:</b> before vs after on 2 or 3 metrics (time, cost, conversion, CPL).</li>
<li><b>What's next:</b> the scale-up path.</li>
</ol>
<h4>Candidates from your own work</h4>
<ul>
<li>Atlas: multi-agent system running multiple ad accounts.</li>
<li>Meta Ads optimisation agent.</li>
<li>The RAG sales assistant demo from weeks 7 to 8.</li>
</ul>
<h4>A 60-second pitch</h4>
<blockquote>"Most companies are experimenting with AI but few have it running in real workflows. I come from 12 years of performance marketing, so I start where the money is: lead handling, reporting and creative production. In 8 weeks we pick one workflow, set a baseline, build a safe version with human approval, and measure it. If it pays, we scale it. I've already built multi-agent systems that run ad accounts, so this isn't theory."</blockquote>
<p>Adjust the numbers and examples per client, and always end by proposing one specific pilot.</p>`,
check: [
 ["What should every case study's results section contain?", "Before-and-after numbers on 2 or 3 business metrics."],
 ["How should a pitch end?", "With one specific, scoped pilot proposal."]
]}
};
