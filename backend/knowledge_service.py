import asyncio
import re
from typing import List, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase
from models import KnowledgeEntry
import logging
from datetime import datetime, timedelta

logger = logging.getLogger(__name__)

class KnowledgeService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        
        # Pre-populated knowledge base from Google Sheets data
        self.initial_articles = [
            {
                "title": "89.6% Is the Amount of Pesticide Remaining 122 Days After Application",
                "url": "https://zerobugs.com/blogs/reference-library/89-6-is-the-amount-of-pesidice-remaining-122-days-after-application",
                "content": "Research study showing that 89.6% of pesticides remain active in homes 122 days after application. This demonstrates the persistence of toxic chemicals in indoor environments and the ongoing exposure risks for families.",
                "summary": "Scientific study showing pesticide persistence in homes and biofilm contamination."
            },
            {
                "title": "Bed Bug Elimination and Prevention",
                "url": "https://zerobugs.com/blogs/reference-library/bed-bug-elimination-and-prevention",
                "content": "ZeroBugs' Four Pillars approach to bed bug control: 1) Detoxification - Breaking down biofilms where pests hide, 2) Decontamination - Removing existing toxins from the environment, 3) Disinfection - Eliminating harmful microorganisms, 4) Dehydration - Our 'Dry to Die' method that safely dehydrates bed bugs without toxins.",
                "summary": "ZeroBugs' Four Pillars approach to bed bug control using toxin-free dehydration methods."
            },
            {
                "title": "Pesticide Exposure in Children",
                "url": "https://publications.aap.org/pediatrics/article/130/6/e1757/30399/Pesticide-Exposure-in-Children",
                "content": "American Academy of Pediatrics research documenting the serious health risks of pesticide exposure in children, including neurological development issues, increased autism rates, and respiratory problems. Children are particularly vulnerable due to their developing systems.",
                "summary": "American Academy of Pediatrics research on pesticide health risks for children."
            },
            {
                "title": "Further evidence of a link between pesticides and Parkinson's",
                "url": "https://www.universityofcalifornia.edu/news/further-evidence-link-between-pesticides-and-parkinsons",
                "content": "UC Davis research providing additional evidence linking pesticide exposure to Parkinson's disease. The study shows that people exposed to certain pesticides have significantly higher rates of developing this neurological condition.",
                "summary": "UC Davis research linking pesticide exposure to Parkinson's disease."
            },
            {
                "title": "EPA: Introduction To Indoor Air Quality",
                "url": "https://zerobugs.com/blogs/reference-library/epa-introduction-to-indoor-air-quality",
                "content": "EPA guidelines on indoor air quality, emphasizing how pesticides and chemicals can persist in indoor environments, creating ongoing health risks. The EPA recommends minimizing chemical use in homes to protect family health.",
                "summary": "EPA guidelines on indoor air quality and chemical persistence in homes."
            }
        ]
        
        self.initial_faqs = [
            {
                "title": "Is ZeroBugs safe for pets?",
                "url": "https://zerobugs.com/pages/pet-safety",
                "content": "Yes, ZeroBugs solutions are completely toxin-free and safe for pets. Our ingredients are EPA 25(b) exempt and generally recognized as safe (GRAS). Unlike traditional pesticides that can poison pets, our dehydration method poses no toxic risk.",
                "summary": "ZeroBugs safety for pets - EPA 25(b) exempt and GRAS-certified."
            },
            {
                "title": "How does ZeroBugs work differently from traditional pesticides?",
                "url": "https://zerobugs.com/pages/how-it-works",
                "content": "ZeroBugs uses our Four Pillars approach: Detoxification (breaking down biofilms), Decontamination (removing existing toxins), Disinfection (eliminating harmful microorganisms), and Dehydration (our 'Dry to Die' method). Instead of poisoning pests with chemicals, we safely dehydrate them.",
                "summary": "Four Pillars approach: Detoxification, Decontamination, Disinfection, and Dehydration."
            },
            {
                "title": "What pests does ZeroBugs control?",
                "url": "https://zerobugs.com/collections/frontpage",
                "content": "ZeroBugs effectively controls bed bugs, ants, cockroaches, and other common household pests using our chemical-free dehydration technology. Our method works on any pest that requires moisture to survive.",
                "summary": "Effective against bed bugs, ants, cockroaches, and other household pests."
            },
            {
                "title": "Why should I avoid traditional pesticides?",
                "url": "https://zerobugs.com/blogs/reference-library/the-dangers-saturating-our-world",
                "content": "Research shows traditional pesticides persist in homes for months (89.6% remain active after 122 days), are linked to serious health issues including Parkinson's disease, autism, cancer, and respiratory problems. They pose ongoing risks to your family's health.",
                "summary": "Traditional pesticides persist in homes and are linked to serious health issues."
            },
            {
                "title": "How long does ZeroBugs treatment last?",
                "url": "https://zerobugs.com/pages/treatment-effectiveness",
                "content": "ZeroBugs provides effective pest control without leaving toxic residues. Our treatment eliminates current pests and breaks the cycle, but doesn't leave harmful chemicals lingering in your home like traditional pesticides do.",
                "summary": "Effective treatment without toxic residues or harmful chemical persistence."
            }
        ]

    async def initialize_knowledge_base(self):
        """Initialize the knowledge base with pre-populated data if empty"""
        try:
            # Check if knowledge base is already populated
            count = await self.db.knowledge_entries.count_documents({})
            if count > 0:
                logger.info(f"Knowledge base already contains {count} entries")
                return

            # Insert articles
            for article_data in self.initial_articles:
                article = KnowledgeEntry(
                    title=article_data["title"],
                    content_type="article",
                    url=article_data.get("url"),
                    content=article_data["content"],
                    summary=article_data["summary"]
                )
                await self.db.knowledge_entries.insert_one(article.dict())

            # Insert FAQs
            for faq_data in self.initial_faqs:
                faq = KnowledgeEntry(
                    title=faq_data["title"],
                    content_type="faq",
                    content=faq_data["content"],
                    summary=faq_data["summary"]
                )
                await self.db.knowledge_entries.insert_one(faq.dict())

            logger.info("Knowledge base initialized with pre-populated data")

        except Exception as e:
            logger.error(f"Error initializing knowledge base: {e}")

    async def search_knowledge(self, query: str, content_type: str = "all", limit: int = 5) -> Dict[str, List[KnowledgeEntry]]:
        """Search the knowledge base for relevant entries"""
        try:
            # Create search filters
            search_filters = {"$text": {"$search": query}}
            type_filters = {}
            
            if content_type != "all":
                type_filters["content_type"] = content_type

            # Combine filters
            final_filter = {**search_filters, **type_filters} if type_filters else search_filters

            # Search with text scoring
            cursor = self.db.knowledge_entries.find(
                final_filter,
                {"score": {"$meta": "textScore"}}
            ).sort([("score", {"$meta": "textScore"})]).limit(limit * 2)

            results = await cursor.to_list(None)
            
            # If no text search results, try regex search
            if not results:
                regex_pattern = {"$regex": query, "$options": "i"}
                fallback_filter = {
                    "$or": [
                        {"title": regex_pattern},
                        {"content": regex_pattern},
                        {"summary": regex_pattern}
                    ]
                }
                
                if type_filters:
                    fallback_filter = {"$and": [fallback_filter, type_filters]}

                cursor = self.db.knowledge_entries.find(fallback_filter).limit(limit * 2)
                results = await cursor.to_list(None)

            # Separate articles and FAQs
            articles = []
            faqs = []
            
            for result in results:
                entry = KnowledgeEntry(**result)
                entry.relevance_score = result.get("score", 0.5)
                
                if entry.content_type == "article":
                    articles.append(entry)
                elif entry.content_type == "faq":
                    faqs.append(entry)

            # Limit results
            articles = articles[:limit]
            faqs = faqs[:limit]

            return {"articles": articles, "faqs": faqs}

        except Exception as e:
            logger.error(f"Error searching knowledge base: {e}")
            return {"articles": [], "faqs": []}

    async def create_text_index(self):
        """Create text index for better searching"""
        try:
            await self.db.knowledge_entries.create_index([
                ("title", "text"),
                ("content", "text"),
                ("summary", "text")
            ])
            logger.info("Text index created for knowledge entries")
        except Exception as e:
            logger.error(f"Error creating text index: {e}")

    def calculate_relevance(self, query: str, entry: KnowledgeEntry) -> float:
        """Calculate relevance score between query and knowledge entry"""
        query_lower = query.lower()
        title_lower = entry.title.lower()
        content_lower = entry.content.lower()
        
        score = 0.0
        
        # Title match (higher weight)
        if query_lower in title_lower:
            score += 0.8
        
        # Content match
        content_matches = len(re.findall(re.escape(query_lower), content_lower))
        score += min(content_matches * 0.1, 0.5)
        
        # Word-based matching
        query_words = query_lower.split()
        for word in query_words:
            if len(word) > 3:  # Only consider meaningful words
                if word in title_lower:
                    score += 0.3
                if word in content_lower:
                    score += 0.1
        
        return min(score, 1.0)