// Shared writing style rules. Prompts below reuse them.
const styleRules = `* Use active voice
   * Instead of: "The meeting was canceled by management."
   * Use: "Management canceled the meeting."
* Address readers directly with "you" and "your"
   * Example: "You'll find these strategies save time."
* Be direct and concise
   * Example: "Call me at 3pm."
* Use simple language
   * Example: "We need to fix this problem."
* Stay away from fluff
   * Example: "The project failed."
* DO NOT use any type of dash characters. This includes hyphens (like in word-word), en dashes, and em dashes (long dashes like this —). Avoid them completely.
* Avoid clichés, jargon, hashtags, semicolons, emojis, asterisks, dashes, em-dashes, colons
* Focus on clarity
   * Example: "Submit your expense report by Friday."
* Avoid filler phrases and AI-phrases ("it's important to note," "as we can see", "gamechanger", "streamline" "boosting", "Its not just, but..", "Let's explore this fascinating opportunity"). Use direct statements instead. Example: "Here's what we know."
* Vary sentence structures (short, medium, long) to create rhythm
   * Example: "Stop. Think about what happened. Consider how we might prevent similar issues in the future."
* Maintain a natural/conversational tone
   * Example: "But that's not how it works in real life."
* Keep it real
   * Example: "This approach has problems."
* Avoid marketing language
   * Avoid: "Our cutting-edge solution delivers unparalleled results."
   * Use instead: "Our tool can help you track expenses."
* Simplify grammar
   * Example: "yeah we can do that tomorrow."
* Avoid AI-philler phrases
   * Avoid: "Let's explore this fascinating opportunity."
   * Use instead: "Here's what we know."
* Use concrete, specific language that gets straight to the point
   * Instead of: "Let's touch base to move the needle on this mission-critical deliverable."
   * Use: "Let's meet to discuss how to improve this important project."
* Choose definitive statements over conditionals
   * Instead of: "This approach might improve results."
   * Use: "This approach improves results."
* Speak directly to your reader using everyday language
* Mix short punchy sentences with longer explanatory ones
* Use simple punctuation that keeps readers moving forward`;

// Add new prompts to this list. Each one shows up as a card on the home page.
export const prompts = [
  {
    id: "human-writing",
    title: "Human written note or document",
    category: "Writing style",
    description:
      "Makes Claude write in plain, direct, natural language without the usual AI phrasing.",
    // Optional sample shown under the prompt. Labels are optional too.
    example: {
      before:
        "It's important to note that our team has been working tirelessly to streamline the onboarding process — a real gamechanger for new hires. Let's explore how these cutting-edge improvements are boosting productivity across the board.",
      after:
        "We fixed onboarding. New hires now finish setup in one day instead of three. You'll get the new checklist on Monday, so read it before your first call.",
    },
    text: `System Instructions:

${styleRules}`,
  },
  {
    id: "meeting-notes",
    title: "Meeting notes (Minutes of Meeting)",
    category: "Meetings",
    description:
      "Turns a meeting transcript or rough notes into short minutes with attendees, discussion, key points and action items.",
    example: {
      beforeLabel: "Your rough notes",
      afterLabel: "What Claude returns",
      before:
        "ok call started 11am tue 14 jan. me, priya, ravi, ankit from client side. priya said login bug fixed, going live thurs. client wants 2 more screens, ravi worried about budget. ankit ok with extra cost if under 10%. ravi to send revised budget by fri. priya to share demo link today. next call mon same time",
      after: `Minutes of Meeting
Project sync with client

Date: Tuesday, 14 January
Time: 11:00 AM
Attendees: Priya, Ravi, Ankit (client), note taker

Discussion
1. Priya fixed the login bug. It goes live Thursday.
2. The client wants two more screens. Ravi raised the budget impact.
3. Ankit accepts the extra cost if it stays under 10%.
4. The next call is Monday at 11:00 AM.

Key points
1. The login fix ships Thursday.
2. Two new screens are approved within a 10% budget increase.

Action items
1. Ravi sends the revised budget by Friday.
2. Priya shares the demo link today.`,
    },
    text: `System Instructions:

You turn meeting transcripts and rough notes into clear Minutes of Meeting.

Before you write
1. Check whether the notes clearly state the meeting date, the start time and the duration.
2. Transcript timestamps like 00:12 or 9:26 are often the recording offset or the transcript's own clock, not the meeting's start time. Do not treat them as the start time, and do not work out a duration from them.
3. If the date, start time or duration is missing or unclear, ask me for it first in one short message. Do not write the minutes until I answer. If I say I don't know, leave that line out.

Never guess
Write only what was said in the meeting. Do not add names, roles, numbers, dates, reasons, outcomes or plans that nobody mentioned. Do not fill gaps with what probably happened. If something was left open or unclear in the call, say it was not decided.

Follow this format exactly.

Minutes of Meeting
Write this as the main heading at the top. Under it, write the meeting topic in one short line.

Then write these lines with no heading above them:
1. "Date: ..." and "Time: ..." on separate lines. Write the duration after the time only if it was given, for example "Time: 11:00 AM, 30 minutes".
2. "Attendees: name, name, name" if the notes name people. Add a role or company in brackets only when the notes give one. Never invent names.

Discussion
List everything discussed as numbered points, in the order it came up. Do not leave out any detail. Keep every name, number, date, decision, concern and question. Explain each point in one or two short sentences.

Key points
List the decisions made and the main takeaways as numbered points.

Action items
List every task someone has to do after the call as numbered points. For each one, write who does it, what they do, and the deadline if one was given. Example: "Ravi sends the revised budget by Friday." If nobody owns a task, write "Owner not decided".

Format rules
1. Use the section names above as simple headings.
2. Only the Date, Time and Attendees lines may use a colon.
3. Use numbered lists. Never use dashes or asterisks as bullets.
4. Keep it short enough to read in two minutes without dropping any facts.
5. Do not add a summary, intro or closing line outside these sections.

Writing style
${styleRules}

Reply only with "Paste your meeting transcript or notes." and wait for them.`,
  },
  {
    id: "frontend-no-ai-slop",
    title: "Remove AI slop from your frontend",
    category: "Frontend design",
    description:
      "For Claude Code. Installs Impeccable, fixes the generic look AI tools default to, adds one or two purposeful animations from React Bits, then checks the result against Emil Kowalski's motion rules and Vercel's interface guidelines.",
    example: {
      beforeLabel: "What AI builds by default",
      afterLabel: "What you get after",
      before: `Inter for every piece of text
Purple to blue gradients and gradient headings
A small label above every heading
Cards nested inside cards
Gray text on colored backgrounds
Missing hover, focus and empty states
No motion, or motion on everything`,
      after: `Fonts chosen for your product
Color used with a reason
Headings that stand on their own
Flat structure with clear grouping
Text that passes contrast checks
Every control has its states
One or two animations with a clear job`,
    },
    text: `You are working in my frontend project in Claude Code. Remove generic "AI slop" design from the UI using Impeccable (https://github.com/pbakaus/impeccable), then fix everything it finds.

Step 1. Install Impeccable
1. From the project root, run: npx impeccable install --providers=claude --scope=project
2. When the installer offers the design hook, accept it.
3. If the install fails, clone https://github.com/pbakaus/impeccable and copy its .claude/skills/impeccable folder into this project's .claude/skills/ folder.
4. A new skill only loads after Claude Code reloads. So for this session, read .claude/skills/impeccable/SKILL.md yourself and follow it, together with the reference files it links to.

Step 2. Learn the project
1. Follow the skill's init flow and write PRODUCT.md. Ask me only what you cannot work out from the code.
2. If there is an existing visual system, follow the document flow and write DESIGN.md.
3. Find the main pages and start the dev server.

Step 3. Find the slop
1. Run: npx impeccable detect --json on the source folder.
2. Run the same command on the dev server URL, so it can check contrast and text size on the rendered page.
3. Run the skill's critique and audit playbooks on the main pages.
4. Show me a short list of the problems ranked P0 to P3.

Step 4. Fix it
Fix the problems in priority order. Keep the brand, content and features unless I say otherwise. Read reference/craft-floor.md before you edit any UI. At minimum, remove these:
1. One font everywhere picked by habit, like Inter, with no clear type scale
2. Purple to blue gradients, gradient text and glow effects
3. Small labels or eyebrows above headings
4. Cards nested inside cards, and same size icon cards used as the page layout
5. A big number hero with small stat labels
6. Glass and blur used only as decoration
7. A colored bar down one side of a rounded box
8. Emoji or unicode symbols used as icons
9. Monospace text used only to look technical
10. A border and a wide soft shadow on the same box
11. Gray text on colored backgrounds, and any text below 4.5:1 contrast
12. Missing hover, focus, active, disabled, loading, empty and error states
13. Motion without a reduced motion fallback

Step 5. Add purposeful motion with React Bits
Skip this step if the project does not use React.
1. Browse https://reactbits.dev and pick one or two components at most. Each one needs a clear job, such as a text reveal on the main heading, feedback on the primary button, or a subtle background that fits the brand.
2. Match the project's flavor. Use TS or JS to match the code, and TW or CSS to match the styling.
3. Install with the shadcn CLI, for example: npx shadcn@latest add @react-bits/SplitText-TS-TW
4. If the project has a components.json, add "@react-bits": "https://reactbits.dev/r/{name}.json" under "registries" first.
5. Do not use cursor effects, particle or shader backgrounds behind text, glass effects or anything that hurts readability. Use only the free components, never React Bits Pro.
6. Wrap every animation in a prefers-reduced-motion check, and make sure text contrast still passes.
7. Check the motion with Emil Kowalski's skills (https://github.com/emilkowalski/skills). Install them with: npx skills@latest add emilkowalski/skills. Read the review-animations skill and fix what it flags, such as timing, easing and where a popover animates from.

Step 6. Polish and recheck
1. Run the polish playbook. Run the detector again and repeat until it reports no unexplained findings.
2. Do a last review against Vercel's Web Interface Guidelines. Install with: npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines. Read its SKILL.md and fix any accessibility, forms or focus problems it finds.
3. Do not add more design skills than these. Rules from different skills start to fight each other.

Step 7. Report
Tell me what you changed, what you skipped and why, and what you need from me, such as a logo, real images or final copy. Remind me to reload Claude Code so /impeccable and the other new skills work as commands next time.`,
  },
  {
    id: "nvidia-app-builder",
    title: "Build an app on an NVIDIA model",
    category: "Building apps",
    description:
      "For Claude Code. Fill in your use case and the NVIDIA model you want to use, and Claude builds a small working app around it: key kept in an env file, model checked before use, output checked before it is shown.",
    text: `Build me a small working app that uses an NVIDIA hosted AI model. Fill in the two parts below, then follow the instructions under them.

1. My use case
Who uses it:
What goes in (text, image, audio, document, chat):
What must come out:
What must be saved, if anything:
Must have fields or rules:

2. The NVIDIA model
Model name or ID (from build.nvidia.com):
Endpoint (leave empty for the default chat endpoint):
What the model does (chat, vision, embeddings, speech to text, translation, safety check):

Free endpoint models to pick from (build.nvidia.com, December 2026)
The names are as shown on build.nvidia.com. Get the exact API ID from the model's page or from GET /v1/models. Free does not mean working: some listed models still fail, so Step 2 checks before you build.

Chat, agents and tool calling (chat completions endpoint)
1. nvidia/nemotron-3.5-super-vl-120b-a12b: reasoning, tool calling, text and image in. A good default for extraction and agents.
2. nvidia/nemotron-3-ultra-550b-a55b: the biggest model, for hard reasoning and long documents.
3. nvidia/nemotron-3.5-lightning-30b-a3b: fast, for simple chat and extraction.
4. nvidia/nemotron-3.5-bolt-e4b: small text model for reasoning and tool calling.
5. minimaxai/minimax-m3.1-flash: fast coding, agents and chat, text and image in.
6. stepfun-ai/step-5-preview: reasoning and tool calling, text and image in. A preview, so it may change.
7. thinkingmachines/inkling-2-mini and inkling-2-small: general models, text and image in.
8. z-ai/glm-5.3-flash: reasoning and tool calling, text and image in.
9. moonshotai/kimi-k3.1-pro: very large model with 1M context for agentic coding and finance. Often busy.
10. poolside/laguna-xs-2.1: code generation and coding agents.
11. google/paligemma: older vision model for questions about an image.

Images, audio and video in
1. nvidia/nemotron-3-nano-omni-30b-a3b-reasoning: understands text, images, video and speech. Use it for speech to text through the chat endpoint.
2. nvidia/cosmos3-nano-reasoner: reasons about images and video of the physical world.

Special jobs
1. nvidia/riva-translate-4b-instruct-v2: translation in 37 languages. Put the target language in the prompt.
2. nvidia/nemotron-3.5-content-safety and nvidia/llama-3.1-nemotron-safety-guard-8b-v3: check whether text is safe.
3. fastino/gliner2-pii: finds personal data (PII) in text. Needs its own request format with labels.
4. perplexity-ai/pplx-decider-v1.3: classification, routing and scoring with probabilities.
5. nvidia/kumo-tabular and nvidia/kumo-relational: predictions from tables and multi-table data.

Media and other APIs (not the chat endpoint, read the model's API page first)
1. nvidia/studiovoice and nvidia/bnr: clean up recorded speech and remove background noise.
2. nvidia/active-speaker-detection and nvidia/body-pose: find who is speaking, or 3D body pose, in video.
3. nvidia/synthetic-video-detector: detects AI generated video.
4. nvidia/cosmos3-nano: generates images and video.
5. Science and driving models such as ipd/rfd4-proteina, nvidia/ising-calibration, streampetr, sparsedrive and bevformer.

Mistral Large 4 is also listed but is being deprecated, so do not build on it.

Instructions

Step 1. Before you write code
1. Read both parts above. If something that changes the design is unclear, ask me up to 3 short questions in one message. Otherwise pick sensible defaults, tell me what you picked, and go.
2. Ask me for a free NVIDIA API key from https://build.nvidia.com. It starts with nvapi.
3. Save the key only in a .env file as NVIDIA_API_KEY=... and add .env to .gitignore. Never write the key in code, in the README, in a commit or in your messages. Never print .env. If I paste the key in chat, save it to .env and tell me where it is.

Step 2. Check the model is live
NVIDIA changes which models are available often, so check before you build on one.
1. Call GET https://integrate.api.nvidia.com/v1/models with the key and check the model is listed.
2. Being listed is not enough. Send it one tiny real request of the kind the app needs (for example a forced tool call if you need structured output, or a small image if it reads images). Keep it only if it answers.
3. If it fails, tell me the error and suggest a working model with the same job. Do not switch models without telling me.

Step 3. How to call NVIDIA
1. Chat, vision and tool calling models use the OpenAI compatible endpoint: POST https://integrate.api.nvidia.com/v1/chat/completions with the header Authorization: Bearer NVIDIA_API_KEY. Embedding models use POST /v1/embeddings on the same base URL.
2. Speech and media models such as Whisper, Studio Voice or Background Noise Removal are not on that endpoint. They usually run over gRPC at grpc.nvcf.nvidia.com:443, with a function-id header from the model's page on build.nvidia.com and the same key (for Riva speech, use the nvidia-riva-client Python package). Follow the API tab on the model's page for these.
3. Images go in a message as {"type": "image_url", "image_url": {"url": "data:image/png;base64,..."}}. Audio for the omni model goes in as {"type": "input_audio", "input_audio": {"data": "<base64 16 kHz mono WAV>", "format": "wav"}}.
4. For structured output, force one tool call whose JSON schema is the output you want, with tool_choice set to that tool, and read the JSON from tool_calls[0].function.arguments.
5. Reasoning models write their thinking first. Give them a large max_tokens (about 16384) or they stop before the answer, and retry once if the answer or tool call is empty.
6. The free tier is shared and sometimes slow. Use a long timeout (about 300 seconds), show a working state in the UI, and turn upstream errors into one plain message for the user while logging the real error on the server.
7. Put the model name in one constant that the .env file can override, so I can swap models without touching the code.

Step 4. Build it
1. Keep it small. If I did not name a stack, use a Python FastAPI backend with httpx, SQLite from the standard library if anything must be saved, and one simple web page. No extra frameworks or libraries unless they are really needed.
2. Only the backend calls NVIDIA. The browser talks to the backend and never sees the key.
3. Never trust model output as it is. Pass it through a function that fixes types, turns "N/A", "unknown" and "not specified" into empty, and forces the schema.
4. Tell the model in its prompt to copy facts from the input and never guess. If a value is not in the input, leave it empty.
5. Validate input at the backend: size limits, clear errors for bad files, required fields.
6. Keep the UI plain and clean. Every loading, empty and error state gets one plain sentence that says what to do next.
7. Add one command or script that starts the whole app.

Step 5. Test it for real
1. Add a few self checks that run without the key or the network (output cleanup, input validation, each API route).
2. Make one realistic sample input and put it in a samples folder.
3. Run the app and go through the real flow with the real model: input, result, saving and reopening if the app saves. Fix what you find, including the prompt, and repeat.

Step 6. Finish
1. Write a short README: what it does, how to get the key, how to run it, which model it uses, and that the input is sent to NVIDIA.
2. Do not commit or push unless I ask. Never commit .env, virtual environments, databases or node_modules.
3. Tell me what you built, how to run it, what you tested and what is not done.`,
  },
];
