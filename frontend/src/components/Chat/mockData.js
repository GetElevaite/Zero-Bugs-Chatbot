// Mock data for ZeroBugs chatbot - simplified responses

export const mockKnowledgeBase = {
  articles: [
    {
      id: 1,
      title: "Bed Bug Elimination and Prevention",
      summary: "ZeroBugs' Four Pillars approach to bed bug control using toxin-free dehydration methods."
    },
    {
      id: 2, 
      title: "Pesticide Persistence Study",
      summary: "Research showing 89.6% of pesticides remain active in homes 122 days after application."
    },
    {
      id: 3,
      title: "Children's Health and Pesticide Exposure",
      summary: "American Academy of Pediatrics research on pesticide health risks for children."
    }
  ],
  faqs: [
    {
      id: 1,
      question: "Is ZeroBugs safe for pets?",
      answer: "Yes, ZeroBugs solutions are completely toxin-free and safe for pets. Our ingredients are EPA 25(b) exempt and generally recognized as safe (GRAS)."
    },
    {
      id: 2,
      question: "How does ZeroBugs work differently from traditional pesticides?",
      answer: "ZeroBugs uses our Four Pillars approach: Detoxification, Decontamination, Disinfection, and Dehydration. Instead of poisoning pests, we dehydrate them safely."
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
    response: "I understand how concerning bed bugs can be. Here's what I recommend based on our research:\n\n**Immediate Steps:**\n• Don't panic - bed bugs are treatable safely\n• Avoid traditional pesticides that persist in your home for months\n\n**ZeroBugs Solution:**\nOur Four Pillars approach provides safe, effective elimination:\n1. **Detoxification** - Breaks down biofilms where pests hide\n2. **Decontamination** - Removes existing toxins\n3. **Disinfection** - Eliminates harmful microorganisms  \n4. **Dehydration** - Our 'Dry to Die' method safely dehydrates bed bugs\n\n**Why This Matters:**\nResearch shows 89.6% of pesticides remain active 122 days after application (Source: *Pesticide Persistence Study*). ZeroBugs protects your family while effectively controlling pests.\n\nWould you like specific guidance on treating your bedroom?",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    isUser: true
  },
  {
    id: 2,
    message: "Are traditional pesticides really that dangerous?",
    response: "Yes, research shows significant health concerns with traditional pesticides:\n\n**Health Risks:**\n• Linked to Parkinson's disease (UC Davis research)\n• Associated with increased autism rates in children\n• Connected to cancer and neurological disorders\n• Respiratory health impacts\n\n**Indoor Persistence:**\nPesticides remain in your home's air and surfaces for months, creating ongoing exposure risks (Source: *EPA Indoor Air Quality Studies*).\n\n**ZeroBugs' Safer Alternative:**\nOur EPA 25(b) exempt, GRAS-certified ingredients provide effective pest control without these health risks. We're committed to transparency in our research.\n\nWhat specific pest concerns do you have?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    isUser: false
  }
];