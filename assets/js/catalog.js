(() => {
  const raw = [
    ['Captions & Posts',[
      ['caption_story','Story Caption Writer','Shape a moment into a short beginning, turning point, and takeaway.'],
      ['caption_educational','Educational Caption Maker','Explain one useful idea in a clear, saveable caption.'],
      ['caption_question','Conversation Caption Builder','Invite a specific, easy-to-answer audience response.'],
      ['caption_launch','Product Launch Caption','Announce a new offer with context, benefit, and next step.'],
      ['caption_bts','Behind-the-Scenes Caption','Make your process or work-in-progress interesting.'],
      ['caption_before_after','Before-and-After Story','Describe a change honestly and show what caused it.'],
      ['caption_testimonial','Testimonial Caption Helper','Turn customer feedback into a respectful story draft.'],
      ['caption_event','Event Announcement Writer','Create a clear event post with details to fill in.'],
      ['caption_community','Community Shoutout Writer','Thank or highlight the people who support your work.'],
      ['caption_offer','Offer Announcement Caption','Explain an offer, who it helps, and its real terms.'],
      ['caption_linkedin','LinkedIn Insight Post','Turn a professional lesson into a useful short post.'],
      ['caption_motivation','Encouraging Caption Maker','Write an uplifting caption grounded in a real action.']
    ]],
    ['Hashtags & Discovery',[
      ['tags_mix','Niche Hashtag Mixer','Build broad, topic-specific, and community hashtag groups.'],
      ['tags_local','Local Business Tag Finder','Combine a service niche with a city or neighborhood.'],
      ['tags_fitness','Fitness Hashtag Set','Find fitness tags across activity, learning, and community.'],
      ['tags_food','Food & Recipe Hashtag Set','Organize food tags for recipes, ingredients, and cooks.'],
      ['tags_travel','Travel Hashtag Set','Mix destination, travel-style, and discovery tags.'],
      ['tags_beauty','Beauty Hashtag Set','Explore beauty, routine, and creator community tags.'],
      ['tags_creator','Creator Hashtag Set','Find broad creator tags plus niche-specific options.'],
      ['tags_campaign','Campaign Tag Brainstormer','Create short, readable branded campaign tag ideas.'],
      ['tags_keywords','Topic Keyword Cluster','Generate searchable topic phrases and related terms.'],
      ['tags_pair','Hashtag & Caption Pairing','Pair a short caption angle with a relevant tag mix.']
    ]],
    ['Hooks & Calls to Action',[
      ['hook_curiosity','Curiosity Hook Writer','Open a post with a question or surprising detail.'],
      ['hook_problem','Problem-to-Solution Hook','Name a relatable obstacle and preview a useful next step.'],
      ['hook_myth','Myth-Busting Opener','Set up a common misconception and invite a clear correction.'],
      ['hook_story','Story Opening Generator','Start with a scene, decision, or turning point.'],
      ['hook_opinion','Point-of-View Opener','Present a thoughtful opinion without rage-bait.'],
      ['hook_short','Short-Video Hook Writer','Create concise spoken opening lines for a vertical video.'],
      ['hook_carousel','Carousel First-Slide Hook','Give a carousel a specific, honest first-slide promise.'],
      ['hook_podcast','Podcast Episode Hook','Introduce a topic and make the episode value clear.'],
      ['hook_email','Email Subject Line Ideas','Draft accurate subject lines in several tones.'],
      ['cta_writer','Call-to-Action Builder','Invite one clear next step without pressure.']
    ]],
    ['Content Ideas & Engagement',[
      ['idea_month','30-Day Prompt Spinner','Create a varied month of prompts around one niche.'],
      ['idea_beginner','Beginner Question Finder','Turn beginner questions into useful post prompts.'],
      ['idea_myth','Myth-vs-Fact Topic Finder','Find teachable myths to examine with evidence.'],
      ['idea_tutorial','Tutorial Topic Generator','Break a skill into practical teaching topics.'],
      ['idea_story','Personal Story Prompt Finder','Find reflective story prompts from real experience.'],
      ['idea_bts','Behind-the-Scenes Prompt Maker','Show the people, choices, and steps behind your work.'],
      ['idea_seasonal','Seasonal Content Brainstormer','Adapt a niche to an upcoming season or occasion.'],
      ['idea_poll','Audience Poll Idea Maker','Write quick polls that help you learn audience preferences.'],
      ['idea_qa','Q&A Prompt Builder','Turn common questions into a response series.'],
      ['idea_challenge','Community Challenge Planner','Design a simple, low-pressure audience challenge.'],
      ['idea_case','Case-Study Prompt Builder','Structure a real example around context, action, and lesson.'],
      ['idea_repurpose','Content Remix Prompt Finder','Find new angles from an idea you already published.']
    ]],
    ['Video & YouTube',[
      ['video_title','YouTube Title Lab','Explore practical, story, list, and curiosity-led title angles.'],
      ['video_tutorial_title','Tutorial Title Maker','Name a clear tutorial and what the viewer will learn.'],
      ['video_vlog_title','Vlog Title Ideas','Frame a vlog around its most interesting real moment.'],
      ['video_shorts','Shorts Script Starter','Draft a concise hook, key point, example, and close.'],
      ['video_script','60-Second Script Outline','Build a tight spoken script with beat-by-beat pacing.'],
      ['video_description','YouTube Description Builder','Draft a useful description with chapters and verified-link slots.'],
      ['video_chapters','Video Chapter Planner','Outline chapters viewers can scan and navigate.'],
      ['video_series','Video Series Planner','Plan a connected series that progresses step by step.'],
      ['video_thumbnail','Thumbnail Text Brainstormer','Try short thumbnail phrases that match the video.'],
      ['video_intro','Video Intro Script Writer','Welcome viewers and explain what the video covers.'],
      ['video_outro','Video Outro Script Writer','Close a video with a recap and one next step.'],
      ['video_broll','B-Roll Shot Planner','Pair spoken points with visuals you can film.']
    ]],
    ['Instagram & TikTok',[
      ['social_bio','Instagram Bio Builder','Draft concise profile bios in different styles.'],
      ['social_tiktok','TikTok Description Mixer','Try short, context-rich descriptions for a clip.'],
      ['social_reel','Reel Caption Mixer','Find a hook, one-line context, and natural prompt.'],
      ['social_story','Instagram Story Sequence','Map a short sequence of story frames with a clear arc.'],
      ['social_carousel','Carousel Outline Creator','Structure a carousel with a strong first and final slide.'],
      ['social_reel_script','Reel Script Starter','Plan a vertical video with spoken and visual beats.'],
      ['social_poll','Instagram Story Poll Builder','Create poll choices that are easy to tap and interpret.'],
      ['social_ugc','UGC Brief Writer','Draft a creator brief with message, shots, and disclosure slots.'],
      ['social_collab','Creator Collaboration Pitch','Write a friendly, specific collaboration proposal.'],
      ['social_profile_cta','Profile Link Call-to-Action','Clarify what visitors will find at your profile link.']
    ]],
    ['Growth & Brand',[
      ['brand_persona','Audience Persona Sketch','Describe an audience with needs, context, and questions.'],
      ['brand_pillars','Content Pillar Builder','Create a focused set of repeatable content themes.'],
      ['brand_voice','Brand Voice Guide Starter','Set practical voice traits and wording examples.'],
      ['brand_audit','Account Audit Checklist','Review profile clarity, content mix, and next experiments.'],
      ['brand_engagement','Engagement Routine Planner','Plan a genuine, sustainable community routine.'],
      ['brand_reply','Community Reply Starter','Respond warmly to a comment or common question.'],
      ['brand_collabs','Collaboration Idea Finder','Find partner concepts with a shared audience fit.'],
      ['brand_experiment','Growth Experiment Planner','Set a measurable, low-risk content experiment.'],
      ['brand_metrics','Weekly Metrics Reflection',"Reflect on a week's results and decide what to test."],
      ['brand_uvp','Unique Value Proposition Draft','Explain who you help, how, and what makes your approach distinct.']
    ]],
    ['Writing & Copy',[
      ['copy_newsletter','Newsletter Intro Writer','Open an email with a personal, useful lead-in.'],
      ['copy_welcome','Welcome Email Draft','Welcome a new subscriber and set expectations.'],
      ['copy_product','Product Description Writer','Describe a product through specific features and benefits.'],
      ['copy_landing','Landing Page Hero Draft','Write a clear headline, supporting line, and action.']
    ]],
    ['Campaigns & Promotion',[
      ['copy_ad','Ad Angle Brainstormer','Compare ethical ad angles for one audience need.'],
      ['copy_promo','Promotion Copy Builder','Explain a promotion clearly, including terms to verify.'],
      ['copy_launch','Launch Sequence Planner','Plan a helpful pre-launch, launch, and follow-up sequence.'],
      ['copy_faq','FAQ Answer Starter','Draft a concise answer and identify details to verify.'],
      ['copy_benefits','Feature-to-Benefit Translator','Explain why a factual product feature matters to a user.'],
      ['copy_testimonial','Testimonial Request Writer','Invite honest feedback without scripting a review.']
    ]],
    ['Planning & Repurposing',[
      ['plan_week','7-Day Content Planner','Build a balanced week of practical prompt formats.'],
      ['plan_month','30-Day Calendar Starter','Draft a flexible month of varied post themes.'],
      ['plan_batch','Batch Recording Planner','Group related filming tasks into manageable sessions.'],
      ['plan_repurpose','Post Repurposing Map','Adapt one idea for video, carousel, story, text, and email.'],
      ['plan_adapt','Platform Adaptation Guide','Adjust one message for different platform formats.'],
      ['plan_brief','Content Brief Builder','Capture audience, objective, proof, format, and next step.'],
      ['plan_campaign','Campaign Sequence Planner','Arrange a campaign into a clear sequence of messages.'],
      ['plan_review','Weekly Content Review','Review what worked, what felt useful, and what to improve.'],
      ['plan_gaps','Content Gap Question Finder','Find unanswered questions and gaps in a topic series.'],
      ['plan_course','Mini-Course Outline Builder','Arrange a subject into a progressive learning path.'],
      ['plan_webinar','Webinar Promotion Planner','Outline useful reminder and follow-up messages.'],
      ['plan_podcast','Podcast Episode Outline','Organize an episode around segments and listener takeaways.'],
      ['plan_blog','Blog Outline Builder','Build a logical article outline from a topic and audience.'],
      ['plan_brand_story','Brand Story Framework','Shape an origin story around motivation and choices.']
    ]]
  ];
  const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  window.NOVIX_TOOLS = raw.flatMap(([category, items]) => items.map(([kind, name, description]) => ({ id: slug(name), category, kind, name, description })));
})();
