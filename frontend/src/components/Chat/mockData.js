// Mock data for ZeroBugs chatbot - will be replaced with actual API calls

export const mockKnowledgeBase = {
  articles: [
    {
      id: 1,
      title: "Bed Bug Elimination and Prevention",
      url: "https://zerobugs.com/blogs/reference-library/bed-bug-elimination-and-prevention",
      summary: "ZeroBugs' Four Pillars approach to bed bug control using toxin-free dehydration methods."
    },
    {
      id: 2, 
      title: "89.6% Is the Amount of Pesticide Remaining 122 Days After Application",
      url: "https://zerobugs.com/blogs/reference-library/89-6-is-the-amount-of-pesidice-remaining-122-days-after-application",
      summary: "Scientific study showing pesticide persistence in homes and biofilm contamination."
    },
    {
      id: 3,
      title: "Pesticide Exposure in Children",
      url: "https://publications.aap.org/pediatrics/article/130/6/e1757/30399/Pesticide-Exposure-in-Children",
      summary: "American Academy of Pediatrics research on pesticide health risks for children."
    }
  ],
  faqs: [
    {
      id: 1,
      question: "Is ZeroBugs safe for pets?",
      answer: "Yes, ZeroBugs solutions are completely toxin-free and safe for pets. According to EPA 25(b) exemption, our ingredients are minimum risk and generally recognized as safe (GRAS)."
    },
    {
      id: 2,
      question: "How does ZeroBugs work differently from traditional pesticides?",
      answer: "ZeroBugs uses our Four Pillars approach: Detoxification (breaking down biofilms), Decontamination (removing toxins), Disinfection (killing harmful microorganisms), and Dehydration (our 'Dry to Die' method that dehydrates pests safely)."
    },
    {
      id: 3,
      question: "What pests does ZeroBugs control?",
      answer: "ZeroBugs effectively controls bed bugs, ants, cockroaches, and other common household pests using our chemical-free dehydration technology."
    }
  ]
};

export const mockConversations = [
  {
    id: 1,
    message: "I found bed bugs in my bedroom. What should I do?",
    response: "I understand how concerning bed bugs can be. According to the ZeroBugs Knowledge Base, here's what you should know:\n\n**Immediate Action:**\n• Don't panic - bed bugs are treatable with the right approach\n• Avoid traditional pesticides that can persist in your home for months\n\n**ZeroBugs Solution:**\nOur Four Pillars approach provides safe, effective bed bug elimination:\n1. **Detoxification** - Breaks down biofilms where pests hide\n2. **Decontamination** - Removes existing toxins from your space\n3. **Disinfection** - Eliminates harmful microorganisms\n4. **Dehydration** - Our 'Dry to Die' method safely dehydrates bed bugs\n\n**Why This Matters:**\nAccording to research cited in our knowledge base, 89.6% of pesticides remain active 122 days after application. ZeroBugs' toxin-free approach protects your family while effectively controlling pests.\n\n[Learn more about bed bug elimination](https://zerobugs.com/blogs/reference-library/bed-bug-elimination-and-prevention)",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 2,
    message: "Are traditional pesticides really that dangerous?",
    response: "Yes, research shows significant health concerns with traditional pesticides. Here's what the science tells us:\n\n**Health Risks (according to peer-reviewed studies):**\n• Linked to Parkinson's disease (UC Davis research)\n• Associated with increased autism rates in children\n• Connected to cancer risks and neurological disorders\n• Respiratory health impacts\n\n**Indoor Persistence:**\nAccording to EPA research, pesticides can remain in your home's air and surfaces for months, creating ongoing exposure risks for your family.\n\n**ZeroBugs' Safer Alternative:**\nOur EPA 25(b) exempt, GRAS-certified ingredients provide effective pest control without these health risks. We're committed to transparency - you can review all the research yourself in our reference library.\n\n[View scientific studies](https://zerobugs.com/blogs/reference-library)",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  }
];

export const mockChatSessions = [
  {
    id: 'session-1',
    title: 'Bed Bug Emergency Help',
    lastMessage: 'I found bed bugs in my bedroom. What should I do?',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    messageCount: 6
  },
  {
    id: 'session-2', 
    title: 'Pet Safety Questions',
    lastMessage: 'Is ZeroBugs safe for my cats?',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    messageCount: 3
  },
  {
    id: 'session-3',
    title: 'Ant Problem Solution',
    lastMessage: 'How do I get rid of ants safely?',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    messageCount: 4
  }
];