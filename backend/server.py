from fastapi import FastAPI, APIRouter, HTTPException, Depends
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List
from datetime import datetime

# Import our models and services
from models import (
    ChatMessageCreate, ChatMessageResponse, ChatSession, 
    KnowledgeSearchRequest, KnowledgeSearchResponse
)
from chat_service import ChatService
from knowledge_service import KnowledgeService

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="ZeroBugs Chatbot API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Initialize services
chat_service = ChatService(db)
knowledge_service = KnowledgeService(db)

# Startup event to initialize knowledge base
@app.on_event("startup")
async def startup_event():
    """Initialize knowledge base and create indexes on startup"""
    try:
        # Create text index for better searching
        await knowledge_service.create_text_index()
        
        # Initialize knowledge base with pre-populated data
        await knowledge_service.initialize_knowledge_base()
        
        logging.info("Application startup completed successfully")
    except Exception as e:
        logging.error(f"Error during startup: {e}")

# Health check endpoint
@api_router.get("/")
async def root():
    return {
        "message": "ZeroBugs Chatbot API", 
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat()
    }

# Chat endpoints
@api_router.post("/chat/message", response_model=ChatMessageResponse)
async def send_message(message_request: ChatMessageCreate):
    """Send a message and get AI response"""
    try:
        # Ensure session exists
        existing_session = await db.chat_sessions.find_one({"id": message_request.session_id})
        if not existing_session:
            # Create new session
            await chat_service.create_session()
        
        # Process the message
        response = await chat_service.process_message(message_request)
        return response
        
    except Exception as e:
        logging.error(f"Error in send_message: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.get("/chat/sessions", response_model=List[ChatSession])
async def get_chat_sessions():
    """Get all chat sessions"""
    try:
        sessions = await chat_service.get_sessions()
        return sessions
    except Exception as e:
        logging.error(f"Error in get_chat_sessions: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/chat/sessions", response_model=ChatSession)
async def create_chat_session(title: str = "New Conversation"):
    """Create a new chat session"""
    try:
        session = await chat_service.create_session(title)
        return session
    except Exception as e:
        logging.error(f"Error in create_chat_session: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.get("/chat/sessions/{session_id}/messages")
async def get_session_messages(session_id: str):
    """Get messages for a specific session"""
    try:
        messages = await chat_service.get_session_messages(session_id)
        return {"messages": messages}
    except Exception as e:
        logging.error(f"Error in get_session_messages: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.delete("/chat/sessions/{session_id}")
async def delete_chat_session(session_id: str):
    """Delete a chat session"""
    try:
        deleted = await chat_service.delete_session(session_id)
        if not deleted:
            raise HTTPException(status_code=404, detail="Session not found")
        return {"message": "Session deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logging.error(f"Error in delete_chat_session: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Knowledge base endpoints
@api_router.get("/knowledge/search", response_model=KnowledgeSearchResponse)
async def search_knowledge(q: str, type: str = "all", limit: int = 5):
    """Search the knowledge base"""
    try:
        results = await knowledge_service.search_knowledge(
            query=q,
            content_type=type,
            limit=limit
        )
        
        return KnowledgeSearchResponse(
            articles=results["articles"],
            faqs=results["faqs"]
        )
        
    except Exception as e:
        logging.error(f"Error in search_knowledge: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()