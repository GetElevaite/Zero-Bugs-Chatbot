from typing import List, Dict, Any, Optional
from motor.motor_asyncio import AsyncIOMotorDatabase
from models import ChatSession, ChatMessage, ChatMessageCreate, ChatMessageResponse
from knowledge_service import KnowledgeService
from llm_service import LLMService
import logging
from datetime import datetime

logger = logging.getLogger(__name__)

class ChatService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.knowledge_service = KnowledgeService(db)
        self.llm_service = LLMService()

    async def create_session(self, title: str = "New Conversation") -> ChatSession:
        """Create a new chat session"""
        try:
            session = ChatSession(title=title)
            await self.db.chat_sessions.insert_one(session.dict())
            return session
        except Exception as e:
            logger.error(f"Error creating chat session: {e}")
            raise

    async def get_sessions(self, limit: int = 50) -> List[ChatSession]:
        """Get all chat sessions, ordered by most recent"""
        try:
            cursor = self.db.chat_sessions.find().sort("updated_at", -1).limit(limit)
            sessions_data = await cursor.to_list(None)
            return [ChatSession(**session) for session in sessions_data]
        except Exception as e:
            logger.error(f"Error getting chat sessions: {e}")
            return []

    async def get_session_messages(self, session_id: str) -> List[ChatMessage]:
        """Get all messages for a specific session"""
        try:
            cursor = self.db.chat_messages.find({"session_id": session_id}).sort("timestamp", 1)
            messages_data = await cursor.to_list(None)
            return [ChatMessage(**message) for message in messages_data]
        except Exception as e:
            logger.error(f"Error getting session messages: {e}")
            return []

    async def process_message(self, message_request: ChatMessageCreate) -> ChatMessageResponse:
        """Process a user message and generate AI response"""
        try:
            # Search knowledge base for relevant information
            knowledge_results = await self.knowledge_service.search_knowledge(
                query=message_request.message,
                content_type="all",
                limit=3
            )
            
            # Combine articles and FAQs for LLM context
            all_knowledge = knowledge_results["articles"] + knowledge_results["faqs"]
            
            # Generate AI response using LLM
            llm_result = await self.llm_service.generate_response(
                user_question=message_request.message,
                knowledge_entries=all_knowledge,
                session_id=message_request.session_id
            )
            
            # Create chat message record
            chat_message = ChatMessage(
                session_id=message_request.session_id,
                user_message=message_request.message,
                ai_response=llm_result["response"],
                sources=llm_result["sources"]
            )
            
            # Save message to database
            await self.db.chat_messages.insert_one(chat_message.dict())
            
            # Update session info
            await self._update_session(
                session_id=message_request.session_id,
                last_message=message_request.message
            )
            
            # Return response
            return ChatMessageResponse(
                id=chat_message.id,
                message=chat_message.user_message,
                response=chat_message.ai_response,
                sources=chat_message.sources,
                timestamp=chat_message.timestamp,
                session_id=chat_message.session_id
            )
            
        except Exception as e:
            logger.error(f"Error processing message: {e}")
            # Return error response
            return ChatMessageResponse(
                id="error",
                message=message_request.message,
                response="I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
                sources=[],
                timestamp=datetime.utcnow(),
                session_id=message_request.session_id
            )

    async def _update_session(self, session_id: str, last_message: str):
        """Update session with latest message info"""
        try:
            # Get current message count
            message_count = await self.db.chat_messages.count_documents({"session_id": session_id})
            
            # Generate title from first message if this is the first message
            session_data = await self.db.chat_sessions.find_one({"id": session_id})
            title = session_data.get("title", "New Conversation") if session_data else "New Conversation"
            
            if message_count == 1:  # First message, generate title
                title = self._generate_session_title(last_message)
            
            # Update session
            await self.db.chat_sessions.update_one(
                {"id": session_id},
                {
                    "$set": {
                        "title": title,
                        "last_message": last_message,
                        "message_count": message_count,
                        "updated_at": datetime.utcnow()
                    }
                }
            )
            
        except Exception as e:
            logger.error(f"Error updating session: {e}")

    def _generate_session_title(self, first_message: str) -> str:
        """Generate a session title based on the first message"""
        # Truncate and clean up the message for title
        title = first_message.strip()
        
        # Remove question marks and common question words for cleaner titles
        title = title.replace("?", "").strip()
        
        # Truncate if too long
        if len(title) > 50:
            title = title[:47] + "..."
        
        # Provide fallback titles for common topics
        title_lower = title.lower()
        if "bed bug" in title_lower:
            return "Bed Bug Help"
        elif "pet" in title_lower or "cat" in title_lower or "dog" in title_lower:
            return "Pet Safety Questions"
        elif "ant" in title_lower:
            return "Ant Problem Solution"
        elif "safe" in title_lower:
            return "Safety Questions"
        elif "pesticide" in title_lower:
            return "Pesticide Information"
        
        return title if title else "New Conversation"

    async def delete_session(self, session_id: str) -> bool:
        """Delete a chat session and all its messages"""
        try:
            # Delete all messages for the session
            await self.db.chat_messages.delete_many({"session_id": session_id})
            
            # Delete the session
            result = await self.db.chat_sessions.delete_one({"id": session_id})
            
            return result.deleted_count > 0
            
        except Exception as e:
            logger.error(f"Error deleting session: {e}")
            return False