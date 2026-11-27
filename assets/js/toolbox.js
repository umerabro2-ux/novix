(() => {
  const tools = window.NOVIX_TOOLS || [];
  const directory = document.querySelector('#tool-directory');
  const search = document.querySelector('#tool-search');
  const filters = document.querySelector('#category-filters');
  const matchCount = document.querySelector('#tool-match-count');
  const empty = document.querySelector('#no-tools');
  const workbench = document.querySelector('#tool-workbench');
  const form = document.querySelector('#tool-form');
  const results = document.querySelector('#tool-results');
  if (!directory || !form || !window.NOVIX_TOOLS) return;

  const safe = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tidy = (s) => s.trim().replace(/\s+/g, ' ');
  const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '');
  const sample = (items, count = 4) => {
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, Math.min(count, a.length));
  };
  const escapeWords = (s) => safe(s);
  let category = 'All tools';
  let activeTool = null;

  const categories = ['All tools', ...new Set(tools.map((t) => t.category))];
  categories.forEach((name) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = `filter-chip${name === category ? ' selected' : ''}`;
    button.textContent = name; button.setAttribute('aria-pressed', String(name === category));
    button.addEventListener('click', () => { category = name; updateFilters(); renderTools(); });
    filters.append(button);
  });
  function updateFilters() {
    filters.querySelectorAll('.filter-chip').forEach((button) => {
      const selected = button.textContent === category;
      button.classList.toggle('selected', selected); button.setAttribute('aria-pressed', String(selected));
    });
  }
  function renderTools() {
    const q = tidy(search.value).toLowerCase();
    const shown = tools.filter((tool) => (category === 'All tools' || tool.category === category) && (!q || `${tool.name} ${tool.category} ${tool.description}`.toLowerCase().includes(q)));
    directory.replaceChildren();
    shown.forEach((tool, index) => {
      const card = document.createElement('a'); card.className = 'tool-card catalog-card'; card.href = '#tool-workbench';
      card.dataset.toolId = tool.id; card.setAttribute('aria-label', `Open ${tool.name}`);
      card.innerHTML = `<span class="catalog-number">${String(tools.indexOf(tool) + 1).padStart(3, '0')}</span><span class="tool-icon ${['icon-blue','icon-violet','icon-pink','icon-teal','icon-orange'][index % 5]}"><i class="bi ${iconFor(tool.category)}" aria-hidden="true"></i></span><span class="tool-arrow"><i class="bi bi-arrow-up-right" aria-hidden="true"></i></span><span class="catalog-category">${safe(tool.category)}</span><h3>${safe(tool.name)}</h3><p>${safe(tool.description)}</p><span class="card-foot">OPEN TOOL <i class="bi bi-arrow-right"></i></span>`;
      card.addEventListener('click', (event) => { event.preventDefault(); openTool(tool); });
      directory.append(card);
    });
    matchCount.textContent = `Showing ${shown.length} of ${tools.length} tools`;
    empty.hidden = shown.length !== 0;
  }
  function iconFor(cat) {
    if (cat.startsWith('Hashtags')) return 'bi-hash';
    if (cat.startsWith('Hooks')) return 'bi-lightning-charge';
    if (cat.startsWith('Content')) return 'bi-lightbulb';
    if (cat.startsWith('Video')) return 'bi-play-btn';
    if (cat.startsWith('Instagram')) return 'bi-camera-reels';
    if (cat.startsWith('Growth')) return 'bi-graph-up-arrow';
    if (cat.startsWith('Writing')) return 'bi-pencil-square';
    if (cat.startsWith('Planning')) return 'bi-calendar3';
    return 'bi-chat-square-text';
  }
  search.addEventListener('input', renderTools);

  function openTool(tool) {
    activeTool = tool;
    document.querySelector('#active-tool-name').textContent = tool.name;
    document.querySelector('#active-tool-description').textContent = tool.description;
    document.querySelector('#tool-topic').value = '';
    document.querySelector('#tool-audience').value = '';
    document.querySelector('#tool-context').value = '';
    const contextLabel = document.querySelector('label[for="tool-context"]');
    const contextInput = document.querySelector('#tool-context');
    if (tool.kind === 'tags_local') { contextLabel.innerHTML = 'City or neighborhood <span>(optional)</span>'; contextInput.placeholder = 'e.g. downtown or Madison'; }
    else if (tool.kind === 'caption_offer' || tool.kind === 'copy_promo') { contextLabel.innerHTML = 'Offer details and terms <span>(optional)</span>'; contextInput.placeholder = 'e.g. what is included, dates, conditions'; }
    else { contextLabel.innerHTML = 'Extra details or goal <span>(optional)</span>'; contextInput.placeholder = 'e.g. keep it friendly and practical'; }
    results.replaceChildren(); workbench.hidden = false;
    workbench.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => document.querySelector('#tool-topic').focus(), 250);
  }
  document.querySelector('#close-tool').addEventListener('click', () => { workbench.hidden = true; results.replaceChildren(); });

  const tagSets = [
    [/fitness|gym|workout|yoga|run|health|train/i, ['fitness','workout','fitlife','fitnessmotivation','wellness','gymcommunity','movement','healthyhabits','trainingtips','fitjourney']],
    [/food|cook|recipe|baking|chef|meal/i, ['foodie','homecooking','recipeideas','foodlover','easyrecipes','cookingtips','foodcommunity','mealprep','bakinglove','tastytips']],
    [/travel|trip|vacation|adventure|hiking/i, ['travelgram','wanderlust','travelguide','exploremore','travelstories','hiddenplaces','adventuretime','travelcommunity','tripideas','slowtravel']],
    [/beauty|makeup|skin|hair|cosmetic/i, ['beautytips','skincarecommunity','makeuplook','beautyroutine','glowtips','haircare','beautycreator','selfcareideas','beautyfinds','makeupinspo']],
    [/fashion|style|outfit|clothing/i, ['styleinspo','outfitideas','dailylook','fashionfinds','personalstyle','wardrobetips','stylecommunity','fashioncreator','wearwhatyoulove','lookbook']],
    [/photo|camera|film|picture/i, ['photography','photooftheday','phototips','visualstorytelling','portraitphotography','creativephotography','photocommunity','shotonfilm','learnphotography','photoideas']],
    [/game|gaming|gamer|stream/i, ['gamingcommunity','gamerlife','gameplay','gamingclips','indiegames','gamingcreator','playtogether','gametips','videogames','streamerlife']],
    [/business|marketing|brand|entrepreneur/i, ['smallbusiness','businessowner','marketingtips','brandbuilding','creativebusiness','entrepreneurlife','businessideas','growyourbrand','creatorbusiness','worksmarter']],
    [/book|read|author|writing|story/i, ['bookstagram','booklover','readingcommunity','writerslife','writingtips','storytelling','readerscorner','bookrecommendations','creativewriting','readmore']],
    [/art|draw|paint|design|craft/i, ['artcommunity','artistsoninstagram','creativeprocess','arttutorial','designinspiration','makersgonnamake','illustrationart','creativeideas','artpractice','dailysketch']],
    [/plant|garden|flower/i, ['gardeningtips','plantcommunity','growyourown','houseplantclub','gardeninspiration','plantcare','urbangarden','gardenlife','plantlover','greenthumb']],
    [/tech|code|software|developer/i, ['techtips','codinglife','developercommunity','learntech','buildinpublic','techcreator','programmingtips','digitaltools','futureoftech','techideas']]
  ];
  const broadTags = ['contentcreator','creativecommunity','inspirationdaily','learnsomethingnew','creativelife','madebyme','shareyourstory','creatorlife','instagood','photooftheday','explorepage','viral'];
  function tagResults(topic, tool, context) {
    const match = tagSets.find(([regex]) => regex.test(topic));
    const base = match?.[1] || ['creatorlife','contentideas','communityfirst','creativejourney','learnwithme','shareyourstory','dailyinspiration','madebyme'];
    const words = topic.toLowerCase().match(/[a-z0-9]+/g)?.map(slug).filter((s) => s.length > 2) || [];
    const specific = [...new Set([...words, ...base])];
    if (tool.kind === 'tags_local' && context) specific.unshift(`${slug(context)}${slug(topic)}`);
    if (tool.kind === 'tags_campaign') return sample([`${slug(topic)}community`, `team${slug(topic)}`, `madefor${slug(topic)}`, `the${slug(topic)}edit`, `${slug(topic)}together`, `my${slug(topic)}story`, `${slug(topic)}challenge`, `discover${slug(topic)}`], 5).map((x) => `#${x}`);
    if (tool.kind === 'tags_keywords') return [`Core topic: ${topic}`, `Related searches: ${words.join(', ') || topic}, ${topic} guide, ${topic} tips, ${topic} ideas`, `Question phrases: how to ${topic}, beginner ${topic}, best way to ${topic}`, 'Check phrases against your audience and the platform search bar.'];
    return [
      `BROAD TAGS\n${sample(broadTags, 5).map((x) => `#${x}`).join('  ')}`,
      `NICHE MATCH\n${sample(specific, 6).map((x) => `#${x}`).join('  ')}`,
      `COMMUNITY MIX\n${sample(['community','creatorsupport','shareyourjourney','learnwithme','creativetips','makerscommunity','inspiredtocreate',...base],5).map((x)=>`#${x}`).join('  ')}`,
      'Tags are topic suggestions, not live popularity rankings. Keep only tags that accurately fit the post.'
    ];
  }

  function captionResults(kind, topic, audience, platform, context) {
    const recipes = {
      caption_story: [`A moment from ${topic}: [describe what happened]. It reminded me that [real lesson].`, `I didn’t expect ${topic} to teach me [lesson]. Here’s the part I’ll remember.`, `This started with [small beginning] and turned into ${topic}. The best bit? [real detail].`],
      caption_educational: [`One useful thing about ${topic}: [tip]. Try it by [clear first step].`, `Quick guide to ${topic}: 1) [step] 2) [step] 3) [step]. Save this for later.`, `If you’re learning ${topic}, start with [simple action]. It makes [specific part] easier.`],
      caption_question: [`What’s the first thing you think of when you hear ${topic}?`, `Which part of ${topic} would you like me to explain next?`, `Your turn: what has worked best for you with ${topic}?`],
      caption_launch: [`Introducing [name], made for people who want [benefit]. Here’s what it does: [fact].`, `A new chapter for [brand]: [offer] is here. See details at [link].`, `We made [product] to help with [need]. Meet it here: [link and real terms].`],
      caption_bts: [`A look behind the scenes of ${topic}: [show one real process detail].`, `Before the finished version came [draft/test/revision]. Here’s a little ${topic} in progress.`, `The part of ${topic} you don’t usually see: [honest moment].`],
      caption_before_after: [`Before: [starting point]. After: [what changed]. The step that helped most was [real action].`, `A small change in ${topic} led to [specific result]. It took [time/effort] and [lesson].`, `Progress with ${topic} wasn’t instant: [honest before] → [current stage].`],
      caption_testimonial: [`“[Exact customer words]” — [name, with permission]. They used [offer] for [context].`, `A kind note from [customer]. We’re glad [specific outcome] was useful.`, `With permission, sharing [customer]’s experience: [verbatim feedback].`],
      caption_event: [`Save the date: [event] on [date] at [place/platform]. Details: [link].`, `Join us for ${topic}: [what guests can expect]. RSVP by [date] at [link].`, `Coming up: [event name]. [Time zone], [date], [location]. Everyone interested in [topic] is welcome.`],
      caption_community: [`A shoutout to [person/group] for [specific contribution]. Thanks for being part of ${topic}.`, `This ${topic} community makes [specific thing] better. What has someone here taught you?`, `Celebrating [community member, with permission] and their [specific work].`],
      caption_offer: [`[Offer name]: [what’s included] for [price/terms]. Available [dates]. Details: [link].`, `If [audience] needs [benefit], [offer] may help. Includes [facts]. Check terms here: [link].`, `A quick note about [offer]: [real terms]. Questions? Ask below.`],
      caption_linkedin: [`A lesson from ${topic}: [insight]. I reached it after [specific context]. What would you add?`, `One process change improved [real area] for us: [change]. The part that mattered was [reason].`, `A useful question for people working on ${topic}: [question]. Here’s my current view: [point].`],
      caption_motivation: [`You don’t need the whole ${topic} plan today. Pick one small next step: [action].`, `Progress in ${topic} can look like [small real win]. Count that, too.`, `When ${topic} feels big, make the next move smaller: [simple action].`]
    };
    const set = recipes[kind] || recipes.caption_story;
    return sample(set.concat(set.map((x) => `${x}\n\n${audience ? `For ${audience}. ` : ''}${context ? `Focus: ${context}.` : `Made for ${platform}.`}`)), 4);
  }
  const hookRecipes = {
    curiosity: [`The surprising part of ${'{T}'} is [reveal a real detail].`,`I tested [approach] for ${'{T}'} — here’s what I learned.`,`Before you try ${'{T}'}, notice this one thing: [detail].`],
    problem: [`Stuck on ${'{T}'}? Start by [one practical step].`,`If [common problem] makes ${'{T}'} hard, try this first: [step].`,`A simpler way to handle [specific challenge] in ${'{T}'}:`],
    myth: [`A common belief about ${'{T}'} is [myth]. What does the evidence say?`,`Let’s check the facts behind this ${'{T}'} claim: [claim].`,`You may have heard [myth] about ${'{T}'}. Here’s the nuance.`],
    story: [`I still remember the moment [scene] changed how I saw ${'{T}'}.`,`This ${'{T}'} story began when [real event].`,`At first, I thought [belief]. Then [event] happened.`],
    opinion: [`My view on ${'{T}'}: [opinion] — because [reason].`,`A respectful disagreement about ${'{T}'}: [point].`,`I’d approach [part of ${'{T}'}] differently. Here’s why.`],
    short: [`One ${'{T}'} tip you can use today: [tip].`,`Stop scrolling if you’re learning ${'{T}'} — [honest takeaway].`,`Here’s a 20-second fix for [specific ${'{T}'} issue].`],
    carousel: [`Save this ${'{T}'} checklist for the next time you [task].`,`Swipe for [number] practical steps to [${'{T}'} outcome].`,`A quick guide to [specific ${'{T}'} question] →`],
    podcast: [`Today we’re asking: [question about ${'{T}'}]?`,`What does [guest] wish they knew earlier about ${'{T}'}?`,`A thoughtful conversation on [specific ${'{T}'} topic].`],
    email: [`A quick idea for ${'{T}'}`,`Your next step with ${'{T}'}`,`One thing to know about ${'{T}'}`]
  };
  const hookType = { hook_curiosity:'curiosity',hook_problem:'problem',hook_myth:'myth',hook_story:'story',hook_opinion:'opinion',hook_short:'short',hook_carousel:'carousel',hook_podcast:'podcast',hook_email:'email' };
  function hookResults(kind, topic) {
    const name = hookType[kind] || 'curiosity';
    const variants = hookRecipes[name].map((s) => s.replaceAll('{T}', topic));
    if (kind === 'cta_writer') return [`Save this ${topic} guide for later.`,`Which part of ${topic} should I cover next?`,`Try [one action] and tell me what you notice.`,`Share this with someone learning about ${topic}.`];
    return sample(variants.concat(variants.map((s) => `Quick version: ${s}`)), 4);
  }
  function ideaResults(kind, topic, audience, platform) {
    const frame = {
      idea_month:['Teach one small ${T} skill','Answer a beginner question about ${T}','Show a real process from ${T}','Compare two ${T} approaches','Share a lesson from doing ${T}','Make a checklist for ${T}','Explain a myth about ${T}','Ask your audience about ${T}'],
      idea_beginner:['What should a beginner know before trying ${T}?','What is the easiest first step in ${T}?','Which ${T} term confuses people most?','What common beginner mistake can be explained kindly?'],
      idea_myth:['Test a popular claim about ${T} against a reliable source.','Explain a ${T} myth and the detail it leaves out.','Compare the common belief about ${T} with your experience.'],
      idea_tutorial:['A step-by-step starter guide to ${T}.','Show how to solve one small ${T} task.','Teach a useful shortcut for ${T}, with its limits.','Make a beginner checklist for ${T}.'],
      idea_story:['A moment you changed your mind about ${T}.','An early mistake and what it taught you about ${T}.','The person or resource that helped you learn ${T}.'],
      idea_bts:['Show the first draft of a ${T} project.','Walk through one choice behind your ${T} process.','Show what a normal ${T} work session looks like.'],
      idea_seasonal:['A seasonal ${T} routine that fits this time of year.','What changes about ${T} when the season shifts?','Make a timely ${T} checklist for [upcoming occasion].'],
      idea_poll:['Which ${T} option would you try first, A or B?','Ask what your audience finds hardest about ${T}.','Let people choose the next ${T} tutorial topic.'],
      idea_qa:['Answer: “How do I start with ${T}?”','Explain a question you hear often about ${T}.','Ask followers to submit their ${T} questions, then answer one.'],
      idea_challenge:['Invite people to try one tiny ${T} step for three days.','Run a low-pressure ${T} show-and-tell prompt.','Share a one-week ${T} learning challenge with flexible pace.'],
      idea_case:['Describe the starting situation, action, and verified result in a ${T} example.','What changed in this ${T} case, and what other factors mattered?','Share a process lesson from a real ${T} project.'],
      idea_repurpose:['Turn a ${T} tip into a short demo.','Expand your ${T} post into a checklist.','Answer a new question in the comments on your ${T} post.']
    };
    const list = (frame[kind] || frame.idea_month).map((s) => s.replaceAll('${T}', topic));
    const lead = audience ? `For ${audience}: ` : '';
    return sample(list.map((x) => `${lead}${x} Format idea: ${platform}.`), 4);
  }
  function videoResults(kind, topic, context, platform) {
    if (kind.includes('title')) return sample([`${topic}: A Practical Beginner’s Guide`,`I Tried ${topic} — What Actually Helped`,`[Number] ${topic} Tips You Can Use This Week`,`What I Wish I Knew Before ${topic}`,`${topic} Explained: [Specific Outcome]`,`Can You [Outcome] with ${topic}? A Real Test`],4);
    if (kind === 'video_description') return [`In this video, we explore ${topic}. ${context || 'Follow along for practical examples and useful details.'}\n\nCHAPTERS\n00:00 Introduction\n[Add accurate timestamps]\n\nRESOURCES\n[Add verified links]\n\nSubscribe for more about ${topic}.\n\n#${slug(topic)} #HowTo`];
    if (kind === 'video_chapters') return [`00:00 The question\n[Add time] Background\n[Add time] Step 1: [detail]\n[Add time] Step 2: [detail]\n[Add time] Common mistake\n[Add time] Recap and next step\n\nTopic: ${topic}`];
    if (kind === 'video_series') return [`EPISODE 1 · ${topic} basics\nEPISODE 2 · Tools and setup\nEPISODE 3 · First project\nEPISODE 4 · Common problems\nEPISODE 5 · Next-level practice\n\nAudience: [define who this series is for].`];
    if (kind === 'video_thumbnail') return sample([`${topic}: START HERE`,`I TESTED [METHOD]`,`[NUMBER] TIPS THAT HELP`,`THE REAL STORY OF ${topic.toUpperCase()}`,`BEFORE YOU TRY THIS`],4);
    if (kind === 'video_intro') return [`“Welcome back. Today we’re looking at ${topic}. By the end, you’ll know [specific takeaway]. Let’s start with [first step].”`,`“If [audience problem] sounds familiar, this guide to ${topic} is for you. We’ll cover [point 1] and [point 2].”`,`“Here’s what I learned while working on ${topic}: [teaser]. First, let’s set the scene.”`];
    if (kind === 'video_outro') return [`“That’s the overview of ${topic}. The main takeaway: [recap]. If you try one thing, start with [action].”`,`“We covered [point 1] and [point 2]. Next, take a look at [related resource] for more on ${topic}.”`,`“Thanks for watching. What question about ${topic} should we cover next?”`];
    if (kind === 'video_broll') return [`VOICEOVER: Introduce ${topic} → VISUAL: wide scene or workspace.`,`VOICEOVER: Explain step 1 → VISUAL: close-up demo with labels.`,`VOICEOVER: Name a common challenge → VISUAL: show the issue, then the fix.`,`VOICEOVER: Recap the result → VISUAL: finished outcome and next step.`];
    const audience = context ? ` for ${context}` : '';
    if (kind === 'video_shorts' || kind === 'video_script') return [`HOOK · “Here’s one thing to know about ${topic}.”\nPOINT · Explain [one specific idea] in a sentence.\nEXAMPLE · Show [real demo or detail].\nCLOSE · Offer [one next step].${audience}`,`0–3s · Ask a clear question about ${topic}.\n3–15s · Show one useful step.\n15–40s · Give a concrete example.\n40–60s · Recap and invite a relevant response.`,`OPEN · “I used to get [challenge] wrong.”\nSTORY · Share your real context about ${topic}.\nLESSON · Explain what changed.\nEND · Suggest one safe next step.`];
    return sample([`A clear walkthrough of ${topic}`,`How ${topic} works for beginners`,`The parts of ${topic} people often miss`,`A real example of ${topic}`],4);
  }
  function socialResults(kind, topic, audience, context) {
    if (kind === 'social_bio') return [`${topic} | Helping ${audience || '[who you help]'} with [real outcome]\n[Role/credential if relevant] · ↓ [useful link]`,`Sharing ideas on ${topic} ✨\n[What you make] for [audience]\n↓ Start here`,`${topic} · [your point of view]\n[Location or specialty]\n✉ [contact/action]`,`Learning, making, sharing ${topic}\n[One thing people can expect] ↓`];
    if (kind === 'social_story') return [`FRAME 1 · Hook: “A question about ${topic}…”\nFRAME 2 · Show the context.\nFRAME 3 · Share one useful point.\nFRAME 4 · Poll: “Want part two?”`,`FRAME 1 · Behind the scenes of ${topic}.\nFRAME 2 · Show one step.\nFRAME 3 · Share what surprised you.\nFRAME 4 · Ask for a response.`,`FRAME 1 · Set up a small problem in ${topic}.\nFRAME 2 · Show your process.\nFRAME 3 · Give the result and one lesson.`];
    if (kind === 'social_carousel') return [`SLIDE 1 · A clear promise about ${topic}\nSLIDE 2 · Why it matters\nSLIDE 3 · Step one\nSLIDE 4 · Example\nSLIDE 5 · Common mistake\nSLIDE 6 · Recap + save/share action`,`SLIDE 1 · [Number] lessons from ${topic}\nSLIDES 2–4 · One lesson + example each\nSLIDE 5 · What you would do next\nSLIDE 6 · Invite a specific question`,`SLIDE 1 · Myth or fact: ${topic}?\nSLIDE 2 · The common belief\nSLIDE 3 · What evidence says\nSLIDE 4 · Nuance\nSLIDE 5 · Takeaway`];
    if (kind === 'social_ugc') return [`CREATOR BRIEF · ${topic}\nAudience: ${audience || '[define audience]'}\nMessage: [one factual benefit]\nShots: product/context, real use, detail\nDeliverable: [format and duration]\nDisclosure: [add required disclosure]`,`UGC ANGLE · Show the real problem ${topic} addresses. Include a personal example, accurate product details, and a clear sponsorship disclosure if relevant.`];
    if (kind === 'social_collab') return [`Hi [name], I enjoy your work on [specific detail]. I’m creating ${topic} for ${audience || '[audience]'}, and I have an idea for [collaboration]. Would you be open to discussing a fair scope and terms?`,`COLLAB IDEA · [Shared topic] mini-series: each creator shares one perspective on ${topic}; cross-link only with mutual approval.`];
    if (kind === 'social_profile_cta') return sample([`Explore my ${topic} guide ↓`,`Start learning ${topic} here ↓`,`See the latest ${topic} project ↓`,`Get the checklist for ${topic} ↓`],4);
    if (kind === 'social_poll') return [`Which ${topic} step feels easier? A) [option] B) [option]`,`What should I explain next about ${topic}? A) [topic] B) [topic]`,`Where are you with ${topic}? A) Just starting B) Practicing`];
    const lines = kind === 'social_reel_script' ? [`OPEN · “A quick ${topic} tip.”\nVISUAL · Show [result].\nVOICE · Explain [one step].\nCLOSE · “Save this if it helps.”`,`HOOK · Ask [question about ${topic}].\nDEMO · Show one specific action.\nPAYOFF · Explain why it works.\nCTA · Invite one relevant question.`] : [`${topic}: a quick reminder that [useful detail]. Save this for later.`,`One small ${topic} idea for ${audience || 'your next post'}: [add an example].`,`Trying something new with ${topic}? Start with [step]. What would you add?`,`A look at ${topic} from another angle: [share a real observation].`];
    return sample(lines,4);
  }
  function growthResults(kind, topic, audience, context) {
    if (kind === 'brand_persona') return [`AUDIENCE SNAPSHOT\nContext: [describe a real situation]\nWants: [goal related to ${topic}]\nQuestions: [what they ask]\nBarriers: [what gets in the way]\nReach them with: [useful format]`,`Before publishing for ${audience || 'your audience'}, interview or poll a few people about ${topic}; use their exact language to refine this sketch.`];
    if (kind === 'brand_pillars') return [`PILLAR 1 · Teach [beginner step] in ${topic}\nPILLAR 2 · Share process and examples\nPILLAR 3 · Answer audience questions\nPILLAR 4 · Tell personal or community stories\nPILLAR 5 · Review resources and tools`,`For ${audience || 'your audience'}, choose 3 pillars: practical guides, honest experiences, and community questions around ${topic}.`];
    if (kind === 'brand_voice') return [`VOICE TRAITS · [3 adjectives]\nDO · Use clear words, specific examples, active verbs.\nAVOID · Vague promises, jargon, fake urgency.\nEXAMPLE · Explain ${topic} like you would to [audience].`,`VOICE CHECK · Is this clear? Is it kind? Is it specific? Does it sound like you? Revise: [paste sample].`];
    if (kind === 'brand_audit') return [`PROFILE CHECK\n□ Can a new visitor tell what ${topic} is about?\n□ Is the audience clear?\n□ Does the bio offer one useful next step?\n□ Do recent posts show a range of formats?\n□ Are claims and links accurate?\n□ What one test will you run next?`];
    if (kind === 'brand_engagement') return [`15-MINUTE COMMUNITY ROUTINE\n5 min · Reply to genuine comments on your ${topic} posts.\n5 min · Ask one useful follow-up question.\n5 min · Note audience questions for future posts.\nSkip engagement bait and automated replies.`];
    if (kind === 'brand_reply') return [`Thanks for asking about ${topic}! [Answer their question directly.]`,`Good point, [name]. In my experience with ${topic}, [specific detail]. What did you notice?`,`I appreciate you sharing that. For ${topic}, one option is [helpful next step].`,`That’s a thoughtful question about ${topic}. I’ll check [detail] before giving a definite answer.`];
    if (kind === 'brand_collabs') return [`PAIR WITH · A creator who teaches [adjacent topic].\nFORMAT · Joint Q&A about ${topic}.\nVALUE · Two different perspectives.\nAGREE FIRST · Scope, credit, timing, disclosures.`,`COMMUNITY IDEA · Partner with [local group or adjacent creator] for a shared ${topic} resource. Set expectations in writing.`];
    if (kind === 'brand_experiment') return [`HYPOTHESIS · If I post [format] about ${topic} for [time], then [audience] may [behavior] because [reason].\nTEST · [Small repeatable change]\nMEASURE · [One relevant metric]\nREVIEW · Compare with your usual posts; keep or adjust.`,`Run a two-week ${topic} test: vary only the opening format. Track saves, thoughtful replies, or watch completion; treat results as a clue, not proof.`];
    if (kind === 'brand_metrics') return [`WEEKLY REFLECTION\nWhat did I publish about ${topic}?\nWhich post led to useful conversation?\nWhat did people save or ask about?\nWhat felt sustainable to make?\nOne experiment for next week: [action].`];
    return [`I help ${audience || '[specific audience]'} with ${topic} by [your approach], so they can [realistic outcome].`,`For [audience] who need [need], I share [specific offer/content] based on [your experience].`,`${topic}, made clearer for [audience]: [what you do] + [how you do it differently].`];
  }
  function copyResults(kind, topic, audience, context) {
    if (kind === 'copy_newsletter') return [`Hi [name],\n\nThis week I’ve been thinking about ${topic}. Here’s one practical idea: [insight].\n\nTry [small action] and let me know how it goes.\n\n[Sign-off]`,`A short note on ${topic}: [why it matters]. Below are [number] useful points and [resource].`];
    if (kind === 'copy_welcome') return [`Subject: Welcome — here’s what to expect\n\nHi [name],\nThanks for joining. I share [type of ${topic} content] about [schedule]. Start here: [useful link].\n\nYou can update preferences or unsubscribe anytime.\n[Name]`,`Welcome! This newsletter is for ${audience || 'people interested in ' + topic}. Expect [frequency] notes with [useful content].`];
    if (kind === 'copy_product') return [`[Product name] helps [audience] with [need]. It includes [verified features]. Best for [use case]. [Link to full details and terms.]`,`Meet [product]: [plain description]. Made with [materials/details]. Size: [details]. Care: [details].`];
    if (kind === 'copy_landing') return [`HEADLINE · ${topic}, made simpler\nSUPPORT · A clear, practical way for ${audience || '[audience]'} to [real benefit].\nCTA · [See how it works]`,`HEADLINE · Get started with ${topic}\nSUPPORT · [Explain what is included, who it is for, and important limits.]\nCTA · [Explore the guide]`];
    if (kind === 'copy_ad') return [`HELPFUL GUIDE · Learn [specific part of ${topic}] with [resource].`,`PROBLEM/SOLUTION · Having trouble with [need]? Explore [offer] and see if it fits.`,`SOCIAL PROOF · [Use a verified, permissioned customer quote about ${topic}.]`,`FEATURE/USE · See how [specific feature] supports [use case].`];
    if (kind === 'copy_promo') return [`[Offer]: [what’s included] for [price]. Valid [dates]. Limits: [terms]. Details: [link].`,`Looking for [benefit]? [Offer] includes [facts]. Check eligibility and terms: [link].`];
    if (kind === 'copy_launch') return [`BEFORE · Explain the problem ${topic} addresses and share a preview.\nLAUNCH · State what is available, who it is for, and verified terms.\nAFTER · Answer real questions and share setup tips.`,`DAY 1 · Teaser\nDAY 2 · Behind the scenes\nDAY 3 · Launch details\nDAY 4 · FAQ\nDAY 5 · Last reminder only if a real deadline exists`];
    if (kind === 'copy_faq') return [`Q: [Common question about ${topic}]\nA: [Direct answer]. [Add condition, exception, or link to full details.]`,`Q: Who is this for?\nA: [Describe audience]. It may not suit [limitation]; see [resource].`];
    if (kind === 'copy_benefits') return [`FEATURE · [Specific feature]\nWHY IT HELPS · [Explain practical effect for ${audience || 'the user'}]\nPROOF · [Add a verified example or measurement]`,`FEATURE · [Fact]\nUSE CASE · When [situation], this can help by [specific effect].`];
    return [`Hi [name], would you be willing to share honest feedback on [topic]? A few sentences about your experience are plenty. No need to include anything you don’t want shared.`,`We’d love to hear what worked and what could improve. If we want to quote your feedback publicly, we’ll ask your permission first.`];
  }
  function planningResults(kind, topic, audience, platform, context) {
    const week = ['Mon · Teach one beginner step','Tue · Answer a real audience question','Wed · Share your process','Thu · Tell a short story','Fri · Compare two approaches','Sat · Recommend a useful resource','Sun · Invite reflection'];
    if (kind === 'plan_week') return week.map((day,i)=>`${day}\n${['Explain the easiest first step in '+topic,'Answer a question from '+(audience||'your audience')+' about '+topic,'Show one part of your '+topic+' workflow','Share a real lesson you learned about '+topic,'Compare two ways to approach '+topic,'Share one resource you actually use for '+topic,'Ask what your audience wants to learn next'][i]}\nFormat: ${platform}`);
    if (kind === 'plan_month') return Array.from({length:30},(_,i)=>`Day ${String(i+1).padStart(2,'0')} · ${['Teach a small step','Answer a question','Show a process','Share a lesson','Compare approaches','Tell a story','Recommend a resource'][i%7]} about ${topic}.`);
    if (kind === 'plan_batch') return [`PREP · Choose 3 ${topic} topics; write one takeaway for each.\nSETUP · Charge gear, check sound/light, gather props.\nRECORD · Film all intros, then demos, then closings.\nWRAP · Save files with clear names and note edit tasks.`,`BATCH SESSION\n1. Outline 3 short videos about ${topic}.\n2. Record B-roll for each.\n3. Film each hook and explanation.\n4. Review footage and schedule edits.`];
    if (kind === 'plan_repurpose' || kind === 'plan_adapt') return [`SHORT VIDEO · Demonstrate one idea from ${topic}.`,`CAROUSEL · Turn the idea into 5 steps with one example.`,`STORY · Share the context and ask a question.`,`TEXT POST · Explain your point of view and a real example.`,`EMAIL · Write a short note with the key takeaway and a resource.`];
    if (kind === 'plan_brief') return [`CONTENT BRIEF · ${topic}\nAudience: ${audience || '[who is this for?]'}\nNeed: [what are they trying to do?]\nTakeaway: [one useful point]\nProof/example: [what supports it?]\nFormat: ${platform}\nNext step: [clear action]\nCheck: [facts, rights, disclosures]`];
    if (kind === 'plan_campaign') return [`1 · Introduce the audience need around ${topic}.\n2 · Share a useful tip or example.\n3 · Explain your approach and evidence.\n4 · Present the offer with accurate terms.\n5 · Answer questions; follow up respectfully.`,`CAMPAIGN CHECK · One clear audience · consistent message · useful non-promotional posts · accessible formats · verified offer details · review date.`];
    if (kind === 'plan_review') return [`WEEKLY REVIEW · ${topic}\nPublished: [what and where]\nMost useful response: [what people asked/saved]\nStrongest format: [reason]\nWhat felt sustainable: [note]\nOne small change next week: [test]`];
    if (kind === 'plan_gaps') return [`What beginner step in ${topic} have I not explained?`,`Which ${topic} terms need a plain-language definition?`,`What edge case or limitation do my posts skip?`,`What question about ${topic} appears repeatedly?`,`Which trusted source or example would make this clearer?`];
    if (kind === 'plan_course') return [`LESSON 1 · ${topic} overview and prerequisites\nLESSON 2 · Core vocabulary and first steps\nLESSON 3 · Guided practice\nLESSON 4 · Common mistakes and feedback\nLESSON 5 · Independent project and next steps\nAdd learning checks and references to each lesson.`];
    if (kind === 'plan_webinar') return [`PROMO FLOW · Save-the-date with topic and audience.\nVALUE POST · Share one useful preview tip.\nREMINDER · Include date, time zone, access details.\nFOLLOW-UP · Share replay/resources and invite questions.`,`WEBINAR OUTLINE · ${topic}\nWelcome · 3 min\nContext · 7 min\nMain teaching · 20 min\nDemonstration · 10 min\nQuestions · 15 min\nRecap and resources · 5 min`];
    if (kind === 'plan_podcast') return [`EPISODE · ${topic}\nCold open: [question or moment]\nContext: [why this matters]\nSegment 1: [idea]\nSegment 2: [example or guest]\nSegment 3: [nuance]\nTakeaway: [one next step]`,`GUEST PREP · What drew you to ${topic}? What changed your mind? What should beginners know? What sources or links should listeners see?`];
    if (kind === 'plan_blog') return [`TITLE · [Specific promise about ${topic}]\nINTRO · Audience problem and scope\nSECTION 1 · Define the key idea\nSECTION 2 · Explain the steps\nSECTION 3 · Add examples and caveats\nCONCLUSION · Recap and next action\nSOURCES · Add verified references`,`FAQ ARTICLE · ${topic}\nStart with the main answer, add sections for [question 1], [question 2], [question 3], then cite reliable sources.`];
    return [`ORIGIN · What first drew you to ${topic}?\nTURNING POINT · What challenge changed your direction?\nCHOICE · What did you decide to do?\nNOW · What are you making or learning?\nINVITATION · Who might connect with this story?`,`Keep it grounded: one specific memory, one real decision, and one lesson. Skip invented drama and unsupported claims.`];
  }
  function produce(tool, topic, audience, platform, context) {
    if (tool.kind.startsWith('caption_')) return captionResults(tool.kind,topic,audience,platform,context);
    if (tool.kind.startsWith('tags_')) return tagResults(topic,tool,context);
    if (tool.kind.startsWith('hook_') || tool.kind === 'cta_writer') return hookResults(tool.kind,topic);
    if (tool.kind.startsWith('idea_')) return ideaResults(tool.kind,topic,audience,platform);
    if (tool.kind.startsWith('video_')) return videoResults(tool.kind,topic,context,platform);
    if (tool.kind.startsWith('social_')) return socialResults(tool.kind,topic,audience,context);
    if (tool.kind.startsWith('brand_')) return growthResults(tool.kind,topic,audience,context);
    if (tool.kind.startsWith('copy_')) return copyResults(tool.kind,topic,audience,context);
    if (tool.kind.startsWith('plan_')) return planningResults(tool.kind,topic,audience,platform,context);
    return [`Start with one clear point about ${topic}.`,`Ask ${audience || 'your audience'} what they want to know about ${topic}.`];
  }
  function renderResults(items) {
    results.replaceChildren();
    const head = document.createElement('div'); head.className = 'results-heading';
    const title = document.createElement('h3'); title.textContent = 'Your fresh drafts';
    const all = document.createElement('button'); all.type='button'; all.className='copy-button'; all.innerHTML='<i class="bi bi-copy" aria-hidden="true"></i> Copy all';
    all.addEventListener('click', async () => copy(items.join('\n\n──────────\n\n'),all));
    const save = document.createElement('button');
    save.type = 'button'; save.className = 'copy-button'; save.innerHTML = '<i class="bi bi-bookmark-plus" aria-hidden="true"></i> Save to account';
    save.addEventListener('click', async () => {
      if (!window.NOVIX_SAVED_WORK) { save.textContent = 'Account setup required'; return; }
      save.disabled = true; save.textContent = 'Saving…';
      const outcome = await window.NOVIX_SAVED_WORK.save({
        tool_id: activeTool.id,
        tool_name: activeTool.name,
        tool_category: activeTool.category,
        input: {
          topic: form.elements.topic.value,
          audience: form.elements.audience.value,
          platform: form.elements.platform.value,
          context: form.elements.context.value
        },
        content: items
      });
      if (outcome.redirected) return;
      save.disabled = false;
      if (outcome.ok) {
        save.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i> Saved';
      } else {
        save.textContent = 'Could not save';
        save.title = outcome.message || 'Please try again.';
      }
    });
    head.append(title,all,save); results.append(head);
    items.forEach((content,index)=>{
      const card=document.createElement('article');card.className='tool-result-card';
      const label=document.createElement('span');label.className='result-label';label.textContent=`DRAFT ${String(index+1).padStart(2,'0')}`;
      const text=document.createElement('p');text.textContent=content;
      const button=document.createElement('button');button.type='button';button.className='copy-button';button.innerHTML='<i class="bi bi-copy" aria-hidden="true"></i> Copy';
      button.addEventListener('click',()=>copy(content,button));
      card.append(label,text,button);results.append(card);
    });
    results.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  async function copy(text,button) {
    try { await navigator.clipboard.writeText(text); button.innerHTML='<i class="bi bi-check2" aria-hidden="true"></i> Copied'; }
    catch { const field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();button.textContent=ok?'Copied':'Select text to copy'; }
    window.setTimeout(()=>{button.innerHTML='<i class="bi bi-copy" aria-hidden="true"></i> Copy';},1600);
  }
  form.addEventListener('submit',(event)=>{
    event.preventDefault(); if(!activeTool)return;
    const topic=tidy(form.elements.topic.value); if(!topic){form.elements.topic.focus();return;}
    const items=produce(activeTool,topic,tidy(form.elements.audience.value),form.elements.platform.value,tidy(form.elements.context.value));
    renderResults(items);
  });
  document.addEventListener('keydown',(event)=>{if(event.key==='Escape'&&!workbench.hidden){workbench.hidden=true;results.replaceChildren();}});
  renderTools();
  const resumeId = new URLSearchParams(window.location.search).get('resume');
  if (resumeId) {
    (async () => {
      const client = window.NOVIX_AUTH && window.NOVIX_AUTH.client;
      if (!client) { window.alert('Connect your NOVIX account first.'); return; }
      const { data: authData, error: authError } = await client.auth.getUser();
      if (authError || !authData.user) { window.location.href = 'account.html'; return; }
      const { data, error } = await client.from('saved_work').select('tool_id, input').eq('id', resumeId).maybeSingle();
      if (error || !data) {
        window.alert('Could not open this saved draft. Make sure the latest saved-work database setup is applied.');
        return;
      }
      const tool = tools.find((item) => item.id === data.tool_id);
      if (!tool) { window.alert('The original tool could not be found.'); return; }
      openTool(tool);
      const input = data.input || {};
      form.elements.topic.value = input.topic || '';
      form.elements.audience.value = input.audience || '';
      form.elements.platform.value = input.platform || 'General';
      form.elements.context.value = input.context || '';
      const url = new URL(window.location.href);
      url.searchParams.delete('resume');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    })();
  }
  if(tools.length!==100) console.error(`NOVIX tool catalog expected 100 entries, got ${tools.length}.`);
})();
