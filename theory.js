// Technical theory lessons written by Claude.
Object.assign(window.LESSONS, {

t1: { title: "Neural networks in plain words", mins: 9, html: `
<p>Every modern AI model, including LLMs, is built from a <b>neural network</b>: a huge stack of simple maths operations whose behaviour is set by millions or billions of adjustable numbers called <b>parameters</b> (or weights).</p>
<h4>The building block: a neuron</h4>
<p>A neuron takes some input numbers, multiplies each by a weight, adds them up, and passes the result through a simple function. On its own it's trivial. Stack thousands in <b>layers</b>, where each layer's output is the next layer's input, and the network can represent extremely complex patterns.</p>
<h4>How it learns</h4>
<ol>
<li>Show the network an example (an image, a sentence) and let it make a prediction.</li>
<li>Measure how wrong it was. This number is the <b>loss</b>.</li>
<li>Work out which direction to nudge every weight to reduce the loss (<b>backpropagation</b> and <b>gradient descent</b>).</li>
<li>Repeat billions of times.</li>
</ol>
<p>No one writes rules by hand. The patterns emerge from the data, which is why data quality matters so much, and why it's hard to explain exactly why a model gave a particular answer.</p>
<h4>Words you'll hear</h4>
<ul>
<li><b>Parameters:</b> the learned weights. "A 70-billion-parameter model" has 70 billion of them.</li>
<li><b>Training:</b> the expensive process of learning the weights, run on GPUs for weeks or months.</li>
<li><b>Inference:</b> using the trained model to answer. This is what you pay for per token.</li>
<li><b>Deep learning:</b> neural networks with many layers.</li>
</ul>
<h4>Why a business leader cares</h4>
<p>Training is a one-off, massive cost borne by model providers. Inference is the ongoing cost your client pays. Almost every client project is about using inference well, not training.</p>`,
check: [
 ["What's the difference between training and inference?", "Training learns the weights (huge one-off cost); inference uses the trained model to produce answers (ongoing, per-use cost)."],
 ["What is a parameter?", "One of the adjustable numbers (weights) the network learns during training."]
]},

t2: { title: "Transformers and attention", mins: 10, html: `
<p>The <b>transformer</b>, introduced by Google researchers in 2017 in the paper "Attention Is All You Need", is the architecture behind GPT, Claude, Gemini and Llama. The "T" in GPT stands for transformer.</p>
<h4>Step 1: tokens become vectors</h4>
<p>Text is split into tokens, and each token is turned into a long list of numbers (an embedding) that captures its meaning. You met embeddings in the RAG chapter; the same idea lives inside the model.</p>
<h4>Step 2: attention</h4>
<p>Attention lets every token look at every other token and decide which ones matter for its meaning. In "the bank raised its interest rate," attention helps "bank" pick up a financial meaning from "interest rate" rather than a river meaning. The model runs many attention "heads" in parallel, each learning to track different relationships (grammar, topic, who "it" refers to).</p>
<h4>Step 3: many layers</h4>
<p>Attention and simple neural network layers alternate dozens of times. Each pass refines the meaning of every token in context. At the end, the model produces a probability for every possible next token, picks one, adds it to the text, and repeats.</p>
<h4>Why transformers won</h4>
<ul>
<li><b>Parallel:</b> older models read word by word; transformers process all tokens at once, which suits GPUs and made training on internet-scale data feasible.</li>
<li><b>Long-range context:</b> attention connects words far apart in a document.</li>
<li><b>General:</b> the same design works for text, code, images, audio and video.</li>
</ul>
<h4>The business takeaway</h4>
<p>Attention over the whole context is why longer inputs cost more and run slower: every token attends to every other. It's also why giving the model the right context (RAG) works so well: attention can draw directly on the documents you provide.</p>`,
check: [
 ["What does attention let a model do?", "Let each token weigh every other token in the context to work out its meaning."],
 ["Why did transformers make huge models practical?", "They process tokens in parallel, which fits GPU hardware and allows training on vast data."]
]},

t3: { title: "How models are trained: pretraining, fine-tuning, RLHF", mins: 9, html: `
<p>A chatbot like Claude or ChatGPT is built in stages. Knowing them explains both the model's strengths and its quirks.</p>
<h4>Stage 1: Pretraining</h4>
<p>The model reads a vast amount of text (web pages, books, code) and learns to predict the next token. The result is a <b>base model</b>: knowledgeable and fluent, but it simply continues text. Ask it a question and it might continue with more questions. This is the expensive stage.</p>
<h4>Stage 2: Supervised fine-tuning (instruction tuning)</h4>
<p>The base model is trained further on many examples of good conversations: a question and a high-quality answer. It learns to behave like a helpful assistant.</p>
<h4>Stage 3: Learning from human (and AI) feedback</h4>
<p>In <b>RLHF</b> (reinforcement learning from human feedback), people compare pairs of answers and pick the better one. A separate <b>reward model</b> learns those preferences, and the assistant is tuned to score higher on it. Variants use AI-generated feedback guided by written principles. This stage shapes helpfulness, tone, refusals and safety.</p>
<h4>Newer: reasoning training</h4>
<p>"Reasoning" or "thinking" models are further trained, often with reinforcement learning on problems with checkable answers (maths, code), to work through steps before answering. They're stronger on hard problems but slower and use more tokens.</p>
<h4>What this explains</h4>
<ul>
<li><b>Knowledge cutoff:</b> knowledge comes from pretraining data, which stops at a date.</li>
<li><b>Hallucination:</b> pretraining rewards plausible text, not verified truth.</li>
<li><b>Personality and refusals:</b> come mostly from fine-tuning and feedback stages.</li>
<li><b>Your fine-tuning:</b> when a company fine-tunes, it's adding a small extra stage on top of all this.</li>
</ul>`,
check: [
 ["What does a base model do if you ask it a question?", "It just continues the text, because it was only trained to predict the next token, not to answer as an assistant."],
 ["What does RLHF use to tune the model?", "A reward model trained on human preference comparisons between answers."]
]},

t4: { title: "APIs, JSON and how software talks", mins: 8, html: `
<p>Almost every AI integration is built on <b>APIs</b>. If you understand them, conversations with developers become much easier.</p>
<h4>What an API is</h4>
<p>An API (application programming interface) is a set of rules for one program to ask another for something. Think of a restaurant: you (the app) don't walk into the kitchen (the server); you give an order to the waiter (the API) in an agreed format, and the waiter brings back the dish (the response).</p>
<h4>A typical web API call</h4>
<ul>
<li><b>Endpoint:</b> the address, such as an ads platform's "campaigns" URL.</li>
<li><b>Method:</b> GET to read, POST to create, PATCH or PUT to update, DELETE to remove.</li>
<li><b>Authentication:</b> an API key or token proving who's asking and what they may do.</li>
<li><b>Request body and response:</b> usually in JSON.</li>
</ul>
<h4>JSON in 30 seconds</h4>
<pre>{
  "campaign": "Tessera Launch",
  "platform": "Meta",
  "daily_budget": 1500,
  "active": true,
  "audiences": ["Dubai", "Abu Dhabi"]
}</pre>
<p>Curly braces hold labelled fields; square brackets hold lists. LLMs read and write JSON well, which is how they call tools and return structured data such as extracted lead details.</p>
<h4>How this connects to AI</h4>
<ul>
<li>Calling Claude, GPT or Gemini is itself an API call: you send JSON with the model, instructions and messages; you get JSON back.</li>
<li>Tool use (lesson 9) means the model outputs JSON saying which API to call with which values; your software makes the call.</li>
<li>MCP (lesson 11) standardises how those tools are described and connected.</li>
</ul>
<h4>Practical limits to know</h4>
<p><b>Rate limits</b> cap how many calls you can make per minute. <b>API keys</b> are secrets: never paste them into chats, documents or code shared publicly.</p>`,
check: [
 ["Which HTTP method reads data, and which creates it?", "GET reads; POST creates."],
 ["Why do LLMs and JSON go well together?", "LLMs can reliably read and produce JSON, so they can output structured data and tool-call instructions that software can act on."]
]},

t5: { title: "Cloud and AI platforms basics", mins: 8, html: `
<p>Most enterprise AI runs in the cloud. You'll be asked which platform, where, and at what cost.</p>
<h4>The big three clouds and their AI platforms</h4>
<ul>
<li><b>Google Cloud:</b> Vertex AI (build and deploy), Gemini models, plus access to partner models including Claude.</li>
<li><b>AWS:</b> Amazon Bedrock (access many models, including Claude, through one service) and SageMaker (custom ML).</li>
<li><b>Microsoft Azure:</b> Azure AI Foundry and Azure OpenAI Service (GPT models), plus other models.</li>
</ul>
<p>Companies often choose the platform matching the cloud they already use, because their data, security controls, billing and procurement are already there.</p>
<h4>Ways to use a model</h4>
<ol>
<li><b>Direct API</b> from the model maker (Anthropic, OpenAI, Google): simplest, newest features first.</li>
<li><b>Through a cloud platform</b> (Bedrock, Vertex, Azure): fits existing cloud contracts, regions and governance.</li>
<li><b>Self-hosted open-weight models</b> (Llama, Mistral, Qwen) on the company's own GPUs or cloud servers: most control over data, most engineering effort.</li>
</ol>
<h4>Terms you'll hear</h4>
<ul>
<li><b>Region:</b> where the data centre is. Matters for data residency rules; check which models are available in or near the UAE.</li>
<li><b>GPU:</b> the chips that run models. Scarce and expensive, which is why self-hosting is a big decision.</li>
<li><b>Latency:</b> response time. Affected by model size, region and load.</li>
<li><b>Provisioned vs on-demand:</b> reserve capacity for steady high volume, or pay per use.</li>
</ul>
<h4>The business takeaway</h4>
<p>"Which model?" is often less important than "which platform fits our data, security and contracts?" Start from where the client's data and IT already live.</p>`,
check: [
 ["Name the AI platforms of AWS, Google Cloud and Azure.", "Amazon Bedrock (and SageMaker), Google Vertex AI, Azure AI Foundry / Azure OpenAI Service."],
 ["Why might a company self-host an open-weight model?", "For maximum control over data and customisation, accepting more engineering effort and GPU cost."]
]}
});
