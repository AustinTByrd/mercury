// @mercury 0.3.0
// Stock AI phrases for mercury/no-slop. The rule, the tests, and the docs read it.
//
// The families follow ai-slop-lint's core pack, narrowed to text that appears in
// an interface. https://github.com/0xBreadguy/ai-slop-lint
// MIT License, Copyright (c) 2026 Bread (0xBreadguy)

/**
 * @typedef {object} PhraseGroup
 * @property {string} title
 * @property {string} fix What to write instead. The linter prints it.
 * @property {[example: string, pattern: RegExp][]} phrases
 */

// Text is matched with straight apostrophes. `(?<=^|[.!?:] )` is a sentence start.

/** @type {PhraseGroup[]} */
export const phraseGroups = [
  {
    title: "Assistant talk",
    fix: "Cut it and start with what the reader needs.",
    phrases: [
      ["As an AI language model", /\bas an? (?:ai|large) (?:language |assistant )?model\b/i],
      ["Great question!", /(?<=^|[.!?:] )(?:that's an? )?(?:really )?(?:great|excellent|fantastic|wonderful|insightful) (?:question|point)\b/i],
      ["Certainly! Here is your plan", /^(?:certainly|absolutely|of course|sure)[!,.] /i],
      ["I'd be happy to help", /\b(?:i'd|i would|we'd|i'm) (?:be )?(?:more than )?(?:happy|glad|delighted) to (?:help|assist|explain|walk)\b/i],
      ["Here's a comprehensive overview", /\bhere's an? (?:comprehensive|detailed|quick|complete) (?:breakdown|overview|summary|guide|look)\b/i],
      ["I hope this helps", /\bhope (?:this|that) (?:helps|clarifies)\b/i],
      ["Let me know if you have any questions", /\blet (?:me|us) know if you (?:have|need|want|'d like) (?:any|more|further|anything)\b/i],
      ["Feel free to reach out", /\b(?:please )?(?:feel free|don't hesitate) to (?:ask|reach out|contact|explore|get in touch)\b/i],
      ["You're absolutely right", /\byou(?:'re| are) (?:absolutely|totally|completely|entirely) right\b/i],
    ],
  },
  {
    title: "Not this, but that",
    fix: "Say what it is and leave out what it is not.",
    phrases: [
      ["It's not just a calendar, it's a command center", /\b(?:not|isn't|aren't) (?:just|only|merely|simply) [^.!?]{1,60}[,;.—–-] ?(?:it's|it is|that's|they're|this is)\b/i],
      ["More than just a calendar", /\bmore than just an? \w+/i],
      ["It's not about speed, it's about trust", /\b(?:not|isn't) about [^.!?]{1,60}[,;.—–-]? ?(?:it's|it is|that's|but) about\b/i],
      ["Not because it's fast, but because it's clear", /\bnot (?:just )?because [^.!?]{1,80}\bbut because\b/i],
      ["Stop guessing. Start knowing", /(?<=^|[.!?:] )stop \w+ing\b[^.!?]{0,40}(?:[.,!;—–-]| and) ?start \w+ing\b/i],
      ["You don't need more tools, you need focus", /\byou don't need (?:more|another) [^.!?]{1,40}[,;.—–-] ?you need\b/i],
      ["No setup. No code. Just results", /(?<=^|[.!?:] )no [^.!?,]{1,30}[.,!] ?no [^.!?,]{1,30}[.,!] ?(?:just|only)\b/i],
    ],
  },
  {
    title: "Build-up",
    fix: "Cut the build-up and state the fact.",
    phrases: [
      ["Here's the thing", /\bhere's (?:the (?:thing|catch|kicker|deal)|why (?:it|this|that) matters)\b/i],
      ["The best part?", /(?<=^|[.!?:] )(?:and )?the (?:best part|result|catch|upshot|verdict|takeaway|answer) ?\?/i],
      ["Sound familiar?", /\bsound familiar\?/i],
      ["Why does this matter?", /\bwhy (?:does|should) (?:this|that|it) matter\?/i],
      ["Let that sink in", /\blet that sink in(?=$|[.!])/i],
      ["Read that again", /(?<=^|[.!?:] )read that again(?=$|[.!])/i],
      ["Buckle up", /(?<=^|[.!?:] )buckle up(?=$|[.!,])/i],
      ["Plot twist", /(?<=^|[.!?:] )plot twist\b/i],
      ["The key takeaway", /(?<=^|[.!?:] )the (?:key takeaway|bottom line|short version)\b/i],
      ["It's worth noting that", /(?<=^|[.!?:] )(?:it's |it is )?(?:worth|important to) not(?:ing|e)\b/i],
      ["Say goodbye to spreadsheets", /\bsay (?:goodbye|hello) to\b/i],
      ["Gone are the days of", /\bgone are the days\b/i],
      ["Look no further", /\blook no further\b/i],
    ],
  },
  {
    title: "Throat clearing",
    fix: "Cut it and open with the first real point.",
    phrases: [
      ["In today's fast-paced world", /\bin (?:today's|the modern|this modern|an? (?:increasingly|ever-changing|ever-evolving)) (?:[\w-]+ ){0,3}(?:world|landscape|era|age|ecosystem|environment)\b/i],
      ["Let's dive in", /\b(?:let's|before we) (?:dive|jump) (?:right |straight )?in(?:to)?\b/i],
      ["Without further ado", /\bwithout further ado\b/i],
      ["In this guide, we'll explore", /\bin this (?:article|post|guide|tutorial|section),? (?:we'll|we will|i'll|we|you'll) (?:explore|dive|walk|examine|discuss|cover|learn)\b/i],
      ["In conclusion", /(?<=^|[.!?:] )(?:in conclusion|to summarize|to sum up|all in all)\b/i],
      ["At the end of the day, it works", /(?<=^|[.!?:] )at the end of the day,/i],
      ["That's where Acme comes in", /\b(?:that's|this is|here's) where [^.!?]{1,40} comes? in(?:to play)?\b/i],
      ["We're excited to announce", /\b(?:excited|thrilled|delighted|proud|honored) to (?:share|announce|unveil|introduce|launch)\b/i],
      ["I hope this email finds you well", /\bhope this (?:email|message|note) finds you\b/i],
      ["Just wanted to circle back", /\b(?:just (?:wanted to (?:reach|touch|check|circle)|circling back)|wanted to take a moment to)\b/i],
      ["Whether you're a founder or a designer", /(?<=^|[.!?:] )whether you're an? [^.!?]{1,40} or an? \w+/i],
    ],
  },
  {
    title: "Hype",
    fix: "Say what the product does, with a number or an example.",
    phrases: [
      ["Seamless", /\bseamless(?:ly)?\b/i],
      ["Effortless", /\beffortless(?:ly)?\b/i],
      ["Supercharge", /\b(?:supercharg|turbocharg)(?:e|ed|es|ing)\b/i],
      // "Unlock account" and "Elevate role" are real actions, so these verbs only
      // count in front of a marketing object.
      ["Unlock your potential", /\b(?:unlock(?:s|ing)?|elevat(?:e|es|ing)|unleash(?:es|ing)?|harness(?:es|ing)?) (?:your(?! (?:account|device|phone|screen|profile|role|permissions)\b)|the (?:full|true|power)|new|more|growth|insights|productivity|potential)\b/i],
      ["Take your work to the next level", /\b(?:to the next level|next-level)\b/i],
      ["Game-changer", /\bgame[- ]chang(?:er|ing)\b/i],
      ["Revolutionize", /\brevolutioni[sz](?:e|es|ed|ing)\b/i],
      ["Transform the way you work", /\b(?:transform|chang|reimagin|rethink)(?:e|es|s|ing)? (?:the way|how) (?:you|we|teams|people)\b/i],
      ["Empower your team", /\bempower(?:s|ed|ing)?\b/i],
      ["Cutting-edge", /\b(?:cutting|bleeding)[- ]edge\b/i],
      ["World-class", /\b(?:world|best)-(?:class|in-class)\b/i],
      ["State-of-the-art", /\bstate[- ]of[- ]the[- ]art\b/i],
      ["Lightning-fast", /\b(?:lightning|blazing(?:ly)?)[- ]fast\b/i],
      ["Paradigm shift", /\bparadigm shift\b/i],
      ["The future of work", /\bthe future of (?:work|\w+ is)\b/i],
      ["Powerful yet simple", /\b(?:powerful|simple|elegant|intuitive),? (?:yet|but) (?:powerful|simple|elegant|intuitive|flexible)\b/i],
      ["Crafted with care", /\b(?:crafted|built|made|designed) with (?:care|love|passion)\b/i],
    ],
  },
  {
    title: "Stock phrases",
    fix: "Use the plain word, or name the thing.",
    phrases: [
      ["Delve into", /\bdelv(?:e|es|ed|ing) (?:into|deeper)\b/i],
      ["A rich tapestry of", /\b(?:(?:rich|intricate|complex|vibrant) tapestry|tapestry of)\b/i],
      ["A testament to", /\ba testament to\b/i],
      ["Paves the way for", /\bpav(?:e|es|ed|ing) the way (?:for|to)/i],
      ["Navigate the complexities of", /\bnavigat(?:e|es|ing) (?:the|this|these) (?:[\w-]+ ){0,2}(?:complexit(?:y|ies)|landscape|intricacies|challenges)\b/i],
      ["Ever-evolving", /\b(?:(?:ever|rapidly|constantly)[- ](?:evolving|changing)|fast-paced)\b/i],
      ["A plethora of", /\ba (?:plethora|myriad|wealth) of\b/i],
      ["A wide array of", /\ba (?:wide|vast|broad) (?:array|range) of\b/i],
      ["Foster collaboration", /\bfoster(?:s|ing)? (?:[\w-]+ ){0,2}(?:innovation|collaboration|culture|community|growth|creativity)\b/i],
      ["Underscoring the importance of", /\b(?:underscor|highlight|showcas|emphasiz|demonstrat)ing (?:the|its|their) (?:[\w-]+ ){0,2}(?:importance|significance|power|potential|impact|value)\b/i],
      ["A holistic approach", /\b(?:holistic|comprehensive) (?:approach|solution|ecosystem|suite)\b/i],
      ["Robust and scalable", /\brobust(?:,| and) scalable\b/i],
      ["Leverage the platform", /\bleverag(?:es|ing|e (?:the|your|our|ai))\b/i],
      ["Streamline your workflow", /\bstreamlin(?:e|es|ed|ing)\b/i],
      ["A double-edged sword", /\bdouble-edged sword\b/i],
      ["Start your journey", /\b(?:start|begin|continue) your (?:[\w-]+ )?journey\b/i],
      ["At your fingertips", /\bat your fingertips\b/i],
      ["One-stop shop", /\bone-stop[- ]shop\b/i],
      ["Everything you need to succeed", /\beverything you need to (?:succeed|grow|thrive|build|ship|scale|get started|know)\b/i],
      ["All your work in one place", /\ball (?:of )?your [^.!?]{1,30} in one place\b/i],
      ["In just a few clicks", /\bin (?:just )?(?:a few|a couple of) (?:simple )?clicks\b/i],
      ["Moves the needle", /\bmov(?:e|es|ing) the needle\b/i],
      ["Keep it top of mind", /\btop of mind\b/i],
      ["As we move forward", /\bas we move forward\b/i],
      ["Well-positioned to", /\bwell-positioned to\b/i],
      ["Let's align on", /\blet's align on\b/i],
    ],
  },
]

/** The first stock phrase in the text and its fix, or null. */
export function findPhrase(text) {
  const straight = text.replace(/[‘’]/g, "'")
  for (const { fix, phrases } of phraseGroups) {
    for (const [, pattern] of phrases) {
      const match = pattern.exec(straight)
      if (match) {
        // Same length as the original, so the author's own apostrophes come back.
        const phrase = text.slice(match.index, match.index + match[0].length)
        return { phrase: phrase.replace(/[\s,;.:!—–-]+$/u, "").trim(), fix }
      }
    }
  }
  return null
}
