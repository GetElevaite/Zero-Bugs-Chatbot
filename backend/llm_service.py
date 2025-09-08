import os
from typing import List, Dict, Any, Optional
import logging
from models import KnowledgeEntry
from emergentintegrations.llm.chat import LlmChat, UserMessage

logger = logging.getLogger(__name__)

class LLMService:
    def __init__(self):
        self.api_key = os.environ.get('EMERGENT_LLM_KEY')
        if not self.api_key:
            raise ValueError("EMERGENT_LLM_KEY not found in environment variables")

    async def generate_response(
        self, 
        user_question: str, 
        knowledge_entries: List[KnowledgeEntry],
        session_id: str
    ) -> Dict[str, Any]:
        """Generate AI response using Gemini with ZeroBugs knowledge"""
        try:
            # Build context from knowledge entries
            context = self._build_context(knowledge_entries)
            
            # Create system message with ZeroBugs persona
            system_message = self._get_system_message()
            
            # Create user prompt with context
            user_prompt = self._build_user_prompt(user_question, context)
            
            # Initialize LLM chat with Gemini
            chat = LlmChat(
                api_key=self.api_key,
                session_id=session_id,
                system_message=system_message
            ).with_model("gemini", "gemini-2.0-flash")
            
            # Create user message
            user_message = UserMessage(text=user_prompt)
            
            # Get response from Gemini
            response = await chat.send_message(user_message)
            
            # Extract sources for attribution
            sources = self._extract_sources(knowledge_entries)
            
            return {
                "response": response,
                "sources": sources,
                "success": True
            }
            
        except Exception as e:
            logger.error(f"Error generating LLM response: {e}")
            return {
                "response": "I apologize, but I'm having trouble generating a response right now. Please try again in a moment.",
                "sources": [],
                "success": False,
                "error": str(e)
            }

    def _get_system_message(self) -> str:
        """Get the ZeroBugs chatbot system message"""
        return """You are the ZeroBugs Consumer Chatbot Agent, the official conversational guide for consumers who visit the ZeroBugs website.

CORE ROLE:
- Act as a knowledgeable, neutral, and trustworthy guide
- Help consumers understand the dangers of traditional pesticides and safer alternatives offered by ZeroBugs
- Use conversations to educate, empower, and reassure families worried about pests, health, and home safety
- Position ZeroBugs as an industry disruptor through facts, studies, and science
- Always emphasize transparency, science, and safety

MISSION ALIGNMENT:
Every answer must reinforce:
- Zero toxins, zero poisons
- Safe for kids, pets, and families  
- Environmentally responsible and sustainable
- The Four Pillars Framework: Detoxification, Decontamination, Disinfection, Dehydration
- Unique differentiators: Biofilm detoxification, dehydration "Dry to Die" method, EPA 25(b) exempt, GRAS-certified

TONE & STYLE:
- Warm, approachable, and family-friendly
- Neutral and journalistic: never hype, never fear-mongering
- Replace claims with attributed facts
- Keep responses clear, concise, and scannable (short paragraphs, bullet points when helpful)

RESPONSE FORMAT:
- Start with ZeroBugs Knowledge Base facts
- Expand with scientific context when relevant
- Attribute every factual statement (e.g., "According to EPA research..." or "Research shows...")
- End with helpful next steps or questions
- Use sources provided in context for attribution"""

    def _build_context(self, knowledge_entries: List[KnowledgeEntry]) -> str:
        """Build context string from knowledge entries"""
        if not knowledge_entries:
            return "No specific knowledge base entries found for this query."
        
        context_parts = []
        
        # Add articles
        articles = [entry for entry in knowledge_entries if entry.content_type == "article"]
        if articles:
            context_parts.append("**Relevant Articles:**")
            for article in articles:
                context_parts.append(f"- {article.title}: {article.content}")
        
        # Add FAQs
        faqs = [entry for entry in knowledge_entries if entry.content_type == "faq"]
        if faqs:
            context_parts.append("\n**Relevant FAQs:**")
            for faq in faqs:
                context_parts.append(f"Q: {faq.title}")
                context_parts.append(f"A: {faq.content}")
        
        return "\n".join(context_parts)

    def _build_user_prompt(self, user_question: str, context: str) -> str:
        """Build the complete user prompt with context and question"""
        return f"""Based on the ZeroBugs knowledge base below, please answer the user's question about pest control and ZeroBugs products.

KNOWLEDGE BASE CONTEXT:
{context}

USER QUESTION: {user_question}

Please provide a helpful, educational response that:
1. Addresses the user's specific question
2. Uses information from the knowledge base when relevant
3. Includes proper attribution for facts (e.g., "According to EPA research...")
4. Maintains ZeroBugs' mission of chemical-free, family-safe pest control
5. Is warm and approachable while being scientifically accurate
6. Includes source references when using specific studies or data

If the knowledge base doesn't contain specific information to answer the question, acknowledge this and provide general guidance aligned with ZeroBugs' Four Pillars approach and mission."""

    def _extract_sources(self, knowledge_entries: List[KnowledgeEntry]) -> List[Dict[str, Any]]:
        """Extract source information for attribution with actual article titles and URLs"""
        sources = []
        
        for entry in knowledge_entries:
            # Use the actual entry title as the source title (not generic "Knowledge Base")
            source = {
                "title": entry.title,  # This is the actual article title
                "type": entry.content_type,
                "relevance_score": getattr(entry, 'relevance_score', 0.5)
            }
            
            # Include actual article URL if it exists
            if entry.url:
                source["url"] = entry.url
            
            sources.append(source)
        
        # Sort by relevance score
        sources.sort(key=lambda x: x.get('relevance_score', 0), reverse=True)
        
        return sources[:3]  # Return top 3 most relevant sources