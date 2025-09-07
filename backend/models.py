from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

# Chat Models
class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    user_message: str
    ai_response: Optional[str] = None
    sources: List[Dict[str, Any]] = []
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class ChatMessageCreate(BaseModel):
    message: str
    session_id: str
    user_id: Optional[str] = None

class ChatMessageResponse(BaseModel):
    id: str
    message: str
    response: str
    sources: List[Dict[str, Any]]
    timestamp: datetime
    session_id: str

class ChatSession(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str = "New Conversation"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    message_count: int = 0
    last_message: Optional[str] = None

# Knowledge Base Models
class KnowledgeEntry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content_type: str  # "article" or "faq"
    url: Optional[str] = None
    content: str
    summary: Optional[str] = None
    last_updated: datetime = Field(default_factory=datetime.utcnow)
    relevance_score: Optional[float] = None

class KnowledgeSearchRequest(BaseModel):
    query: str
    type: str = "all"  # "all", "articles", "faqs"
    limit: int = 5

class KnowledgeSearchResponse(BaseModel):
    articles: List[KnowledgeEntry] = []
    faqs: List[KnowledgeEntry] = []