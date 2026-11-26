(() => {
  const root = document.querySelector('[data-tool]');
  const form = document.querySelector('.generator-form');
  const results = document.querySelector('.results');
  if (!root || !form || !results) return;

  const clean = (value) => value.trim().replace(/\s+/g, ' ');
  const escapeHtml = (value) => value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '');
  const pick = (items, n) => {
    const pool = [...items];
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    return pool.slice(0, n);
  };
  const nicheTags = [
    { match: /fitness|gym|workout|yoga|run|health|train/, tags: ['fitness', 'workout', 'fitlife', 'fitnessmotivation', 'wellness', 'gymcommunity', 'movement', 'healthyhabits', 'trainingtips', 'fitjourney'] },
    { match: /food|cook|recipe|baking|chef|meal/, tags: ['foodie', 'homecooking', 'recipeideas', 'foodlover', 'easyrecipes', 'cookingtips', 'foodcommunity', 'mealprep', 'bakinglove', 'tastytips'] },
    { match: /travel|trip|vacation|adventure|hiking/, tags: ['travelgram', 'wanderlust', 'travelguide', 'exploremore', 'travelstories', 'hiddenplaces', 'adventuretime', 'travelcommunity', 'tripideas', 'slowtravel'] },
    { match: /beauty|makeup|skin|hair|cosmetic/, tags: ['beautytips', 'skincarecommunity', 'makeuplook', 'beautyroutine', 'glowtips', 'haircare', 'beautycreator', 'selfcareideas', 'beautyfinds', 'makeupinspo'] },
    { match: /fashion|style|outfit|clothing/, tags: ['styleinspo', 'outfitideas', 'dailylook', 'fashionfinds', 'personalstyle', 'wardrobetips', 'stylecommunity', 'fashioncreator', 'wearwhatyoulove', 'lookbook'] },
    { match: /photo|camera|film|picture/, tags: ['photography', 'photooftheday', 'phototips', 'visualstorytelling', 'portraitphotography', 'creativephotography', 'photocommunity', 'shotonfilm', 'learnphotography', 'photoideas'] },
    { match: /game|gaming|gamer|stream/, tags: ['gamingcommunity', 'gamerlife', 'gameplay', 'gamingclips', 'indiegames', 'gamingcreator', 'playtogether', 'gametips', 'videogames', 'streamerlife'] },
    { match: /business|marketing|brand|entrepreneur|small business/, tags: ['smallbusiness', 'businessowner', 'marketingtips', 'brandbuilding', 'creativebusiness', 'entrepreneurlife', 'businessideas', 'growyourbrand', 'creatorbusiness', 'worksmarter'] },
    { match: /book|read|author|writing|story/, tags: ['bookstagram', 'booklover', 'readingcommunity', 'writerslife', 'writingtips', 'storytelling', 'readerscorner', 'bookrecommendations', 'creativewriting', 'readmore'] },
    { match: /art|draw|paint|design|craft/, tags: ['artcommunity', 'artistsoninstagram', 'creativeprocess', 'arttutorial', 'designinspiration', 'makersgonnamake', 'illustrationart', 'creativeideas', 'artpractice', 'dailysketch'] },
    { match: /plant|garden|flower/, tags: ['gardeningtips', 'plantcommunity', 'growyourown', 'houseplantclub', 'gardeninspiration', 'plantcare', 'urbangarden', 'gardenlife', 'plantlover', 'greenthumb'] },
    { match: /tech|code|software|ai|developer/, tags: ['techtips', 'codinglife', 'developercommunity', 'learntech', 'buildinpublic', 'techcreator', 'programmingtips', 'digitaltools', 'futureoftech', 'techideas'] }
  ];
  const generators = {
    caption(topic, choice) {
      const t = escapeHtml(topic), p = choice || 'your next post';
      const sets = [
        [`A small win in ${t} that deserves a moment ✨`, `I tried ${t} so you can see what actually helped.`, `The part of ${t} I keep coming back to: [add your real detail].`, `A fresh start with ${t}. What would you add?`, `Today’s reminder: progress with ${t} can be simple.`, `Behind the scenes of ${t}: [share one honest detail].`, `One thing I learned while working on ${t}…`, `Save this ${t} idea for the day you need it.`],
        [`If ${t} has been on your mind, start here: [your first step].`, `Let’s make ${t} feel a little less complicated.`, `Three things I wish I knew about ${t}: [add your list].`, `A question for anyone exploring ${t}: what’s your biggest challenge?`, `The ${t} tip I’d send to a friend: [your tip].`, `Not perfect, just making progress with ${t}.`, `I used to overlook this about ${t}. Maybe you do too?`, `A quick note from my ${t} journey.`]
      ];
      return pick(sets.flat(), 5).map((s) => `${s}\n\n${p === 'General' ? 'What do you think?' : `Made for ${escapeHtml(p)} · What’s your take?`}`);
    },
    hashtags(topic) {
      const base = slug(topic) || 'creator';
      const words = topic.toLowerCase().match(/[a-z0-9]+/g) || ['creator'];
      const match = nicheTags.find((x) => x.match.test(topic));
      const specific = match ? match.tags : [`${base}tips`, `${base}community`, `${base}ideas`, `learn${base}`, `${base}inspiration`, `${base}creator`, `${base}journey`, `${base}daily`, `${base}guide`, `discover${base}`];
      const broad = ['contentcreator', 'creativecommunity', 'inspirationdaily', 'learnsomethingnew', 'creativelife', 'madebyme', 'shareyourstory', 'newideas', 'creatorlife', 'communityfirst', 'instagood', 'photooftheday', 'explorepage', 'viral'];
      const wordTags = words.map(slug).filter((x) => x.length > 2);
      return [
        `<b>Broad &amp; recognizable</b><br>${pick(broad, 5).map((x) => `#${x}`).join('　')}`,
        `<b>${escapeHtml(topic)} niche</b><br>${pick([...new Set([...wordTags, ...specific])], 6).map((x) => `#${x}`).join('　')}`,
        `<b>Community &amp; conversation</b><br>${pick(['community', 'creatorsupport', 'shareyourjourney', 'learnwithme', 'creativetips', 'makerscommunity', 'inspiredtocreate', 'letstalkaboutit', ...specific], 5).map((x) => `#${x}`).join('　')}`,
        `<em>Includes familiar broad tags and topic matches. This is not a live popularity ranking; broad tags may be crowded. Check relevance and current platform rules.</em>`
      ];
    },
    titles(topic) {
      const t = escapeHtml(topic);
      const patterns = [
        [`${t}: The Beginner’s Guide I Needed`, `Start ${t} the Simple Way (Step by Step)`, `New to ${t}? Try These First Steps`, `How to Start ${t} Without Overthinking It`],
        [`I Tried ${t} for a Week — Here’s What I Learned`, `What Nobody Told Me About ${t}`, `My Honest ${t} Progress: The Wins and the Hard Bits`, `I Changed One Thing About ${t}. Here’s What Happened`],
        [`5 ${t} Mistakes Beginners Can Avoid`, `${t} Tips That Make the Process Easier`, `The ${t} Checklist I Use Every Time`, `A Better Way to Approach ${t}`],
        [`Can You Really Improve at ${t}? Let’s Find Out`, `I Tested 3 Ways to Do ${t}`, `${t}: What Works, What Doesn’t, and Why`, `The Truth About Getting Started with ${t}`]
      ];
      return pick(patterns.flat(), 6);
    },
    descriptions(topic, choice, extra) {
      const t = escapeHtml(topic), note = extra ? `In this video: ${escapeHtml(extra)}.` : 'We’ll walk through the key steps, useful details, and what to try next.';
      return [
        `Want a clearer way to approach ${t}?\n\n${note}\n\nCHAPTERS\n00:00 Introduction\n[Add accurate timestamps]\n\nRESOURCES\n[Add verified links]\n\nSubscribe for more practical videos about ${t}.\n\n#${slug(topic)} #HowTo`,
        `Today we’re exploring ${t} with practical examples you can adapt. ${note}\n\nWHAT YOU’LL LEARN\n• [Add the first real takeaway]\n• [Add another key point]\n• [Add what viewers can try]\n\nLinks and references: [Add sources]\n\n#${slug(topic)} #LearnWithMe`,
        `If ${t} is new to you, this video is a friendly place to begin. ${note}\n\nTIMESTAMPS\n[Add chapters after editing]\n\nMore about ${t}: [Add your related video or resource]\n\nThanks for watching!` 
      ];
    },
    bios(topic, choice) {
      const t = escapeHtml(topic), style = choice.toLowerCase();
      const lines = {
        warm: [`Sharing the little joys of ${t} ✨\nLearning as I go · Come say hi ↓`, `A curious soul making things around ${t} 🌿\nGood ideas, friendly notes ↓`, `Here for ${t}, kind people, and fresh starts\nA little of what I love ↓`],
        professional: [`${t} | Practical ideas for [audience]\nHelping you [real outcome]\nWork with me ↓`, `Making ${t} easier to understand\n[Role] · [Location]\nEnquiries ↓`, `${t} creator | [specific specialty]\nSharing useful resources\nExplore ↓`],
        playful: [`Part-time daydreamer, full-time ${t} fan ✨\nTrying things and sharing the good bits ↓`, `Powered by curiosity & ${t} ☕\nMaking, learning, repeating\nCome hang out ↓`, `A tiny corner of the internet for ${t}\nExpect experiments 🌱`],
        minimal: [`${t} · Ideas & notes\nMade with care ↓`, `Creating around ${t}\n[City] · [Link]`, `${t} | [Your point of view]\n↓ Start here`]
      };
      return lines[style] || lines.warm;
    },
    tiktok(topic) {
      const t = escapeHtml(topic);
      return pick([`The ${t} tip I wish I knew sooner 👀`, `Try this next time you work on ${t} ✨`, `POV: you’re finally making time for ${t}`, `A quick ${t} idea to save for later`, `Let’s test a simple ${t} trick — does it help?`, `One small ${t} win from this week 🌱`, `Here’s the part of ${t} nobody showed me`, `Tell me your best ${t} tip in the comments`], 5);
    },
    ideas(topic, choice) {
      const t = escapeHtml(topic), platform = escapeHtml(choice || 'your platform');
      const patterns = [
        `Beginner map: explain the first 3 steps someone needs to try ${t}. Format for ${platform}: a short carousel or video.`,
        `Myth check: choose one common belief about ${t}, then show evidence or a real example.`,
        `Process post: show how you go from the first step to a finished ${t} result.`,
        `Answer one real question a beginner asks about ${t}. Use the question as your opening line.`,
        `Before and after: share a genuine change you experienced with ${t}, including what caused it.`,
        `Resource roundup: list 3 tools, references, or habits you actually use for ${t}.`,
        `Opinion prompt: what is one thing about ${t} you would do differently? Explain why.`,
        `Mini challenge: invite your audience to try one safe, simple ${t} step and report back.`,
        `A day in the life: show one ordinary moment from your ${t} routine, with context.`,
        `Compare two approaches to ${t}; say who might benefit from each and where they differ.`
      ];
      return pick(patterns, 6);
    },
    hooks(topic) {
      const t = escapeHtml(topic);
      return pick([`I wish someone had explained this part of ${t} earlier…`, `Before you try ${t}, here’s one thing to know.`, `The simplest change that helped me with ${t}:`, `Let’s clear up a common question about ${t}.`, `I tested a new approach to ${t} — here’s what happened.`, `If you’re stuck with ${t}, try looking at this first.`, `Three things I learned while figuring out ${t}.`, `This is what progress with ${t} really looked like for me.`, `Can we make ${t} easier? Start with this.`, `Here’s the small detail about ${t} that changed my approach.`], 6);
    },
    repurpose(topic, choice) {
      const t = escapeHtml(topic), source = escapeHtml(choice || 'your original post');
      return [`<b>Short video</b><br>Open with the main takeaway about ${t}. Show one example, then end with one question.`, `<b>Carousel</b><br>Slide 1: the promise. Slides 2–4: key points about ${t}. Final slide: a clear next step.`, `<b>Text post</b><br>Start with your perspective on ${t}, support it with one real example, and invite a thoughtful reply.`, `<b>Story or short update</b><br>Share one behind-the-scenes moment about ${t}; add a poll or question sticker.`, `<b>Email or newsletter</b><br>Turn ${source} into a short note: context, 3 useful points, one link or action.`];
    },
    planner(topic, choice, extra) {
      const t = escapeHtml(topic), goal = escapeHtml(extra || 'help your audience');
      const days = ['Mon · Teach one beginner step', 'Tue · Answer a real audience question', 'Wed · Share a process or behind-the-scenes moment', 'Thu · Tell a short personal story', 'Fri · Compare two approaches', 'Sat · Share a useful resource list', 'Sun · Invite reflection or conversation'];
      return days.map((day, i) => `<b>${day}</b><br>${['Create a simple ${topic} tip for ' + choice, 'Make a quick FAQ post about ${topic}', 'Show your ${topic} setup or workflow', 'Share a lesson you learned about ${topic}', 'Explain a common ${topic} choice', 'Recommend resources you personally use for ${topic}', 'Ask your audience what they want to learn about ${topic}'][i].replaceAll('${topic}', t).replaceAll('${choice}', escapeHtml(choice || 'your platform'))}<br><em>Goal: ${goal}.</em>`);
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const topic = clean(form.elements.topic?.value || '');
    if (!topic) { form.elements.topic?.focus(); return; }
    const type = root.dataset.tool;
    const choice = clean(form.elements.platform?.value || '');
    const extra = clean(form.elements.extra?.value || '');
    const fn = generators[type];
    if (!fn) return;
    const items = fn(topic, choice, extra);
    results.replaceChildren();
    const heading = document.createElement('h3'); heading.textContent = 'Fresh options for your idea'; results.append(heading);
    items.forEach((content, index) => {
      const card = document.createElement('article'); card.className = 'result-card';
      const body = document.createElement('div'); body.className = 'result-copy';
      body.innerHTML = `<span class="result-label">OPTION ${String(index + 1).padStart(2, '0')}</span><p>${content.replace(/\n/g, '<br>')}</p>`;
      const button = document.createElement('button'); button.className = 'copy-button'; button.type = 'button';
      button.innerHTML = '<i class="bi bi-copy" aria-hidden="true"></i> Copy';
      button.addEventListener('click', async () => {
        const plain = body.querySelector('p').innerText;
        try { await navigator.clipboard.writeText(plain); button.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i> Copied'; }
        catch { const area = document.createElement('textarea'); area.value = plain; area.style.position = 'fixed'; area.style.opacity = '0'; document.body.append(area); area.select(); const ok = document.execCommand('copy'); area.remove(); button.innerHTML = ok ? '<i class="bi bi-check2" aria-hidden="true"></i> Copied' : 'Select text'; }
        window.setTimeout(() => { button.innerHTML = '<i class="bi bi-copy" aria-hidden="true"></i> Copy'; }, 1800);
      });
      card.append(body, button); results.append(card);
    });
    results.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
})();
