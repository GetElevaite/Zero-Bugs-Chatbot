# ZeroBugs Chatbot - Frontend/Backend Integration Contracts

## API Contracts

### 1. Chat Messages API
**POST /api/chat/message**
```json
{
  "message": "Is ZeroBugs safe for pets?",
  "session_id": "session-12345",
  "user_id": "user-optional"
}
```
**Response:**
```json
{
  "id": "msg-67890",
  "message": "Is ZeroBugs safe for pets?",
  "response": "Yes, ZeroBugs solutions are completely toxin-free...",
  "sources": [
    {
      "title": "EPA 25(b) Exemption Guidelines",
      "url": "https://zerobugs.com/reference"
    }
  ],
  "timestamp": "2025-01-07T10:30:00Z",
  "session_id": "session-12345"
}
```

### 2. Knowledge Base Search API
**GET /api/knowledge/search?q=bed%20bugs&type=all**
```json
{
  "articles": [
    {
      "title": "Bed Bug Elimination and Prevention",
      "url": "https://zerobugs.com/blogs/reference-library/bed-bug-elimination-and-prevention",
      "summary": "ZeroBugs' Four Pillars approach...",
      "relevance_score": 0.95
    }
  ],
  "faqs": [
    {
      "question": "How does ZeroBugs work against bed bugs?",
      "answer": "ZeroBugs uses dehydration technology...",
      "relevance_score": 0.87
    }
  ]
}
```

### 3. Chat Sessions API
**GET /api/chat/sessions**
```json
{
  "sessions": [
    {
      "id": "session-12345",
      "title": "Bed Bug Emergency Help",
      "last_message": "I found bed bugs in my bedroom",
      "timestamp": "2025-01-07T09:15:00Z",
      "message_count": 6
    }
  ]
}
```

**GET /api/chat/sessions/{session_id}/messages**
```json
{
  "messages": [
    {
      "id": "msg-1",
      "message": "I found bed bugs in my bedroom. What should I do?",
      "response": "I understand how concerning bed bugs can be...",
      "timestamp": "2025-01-07T09:15:00Z",
      "sources": [...]
    }
  ]
}
```

## Mock Data to Replace

### Current Mock Data in `/frontend/src/components/Chat/mockData.js`:
1. **mockKnowledgeBase** → Replace with Google Sheets API integration
2. **mockConversations** → Replace with database-stored conversations  
3. **mockChatSessions** → Replace with user session management

## Backend Implementation Plan

### 1. Knowledge Base Integration
- **Google Sheets API**: Fetch Articles and FAQs tabs from provided URLs
- **Caching**: Store knowledge base in MongoDB for faster access
- **Search**: Implement text search across articles/FAQs
- **Refresh**: Periodic sync with Google Sheets (every 24 hours)

### 2. LLM Integration (Emergent LLM Key)
- **Gemini Integration**: Use emergentintegrations library
- **Context Building**: Combine user question + relevant knowledge base entries
- **Response Generation**: Generate educational, attributed responses
- **Source Attribution**: Include citations for all factual claims

### 3. Database Models
```python
# Chat Session
class ChatSession:
    id: str
    title: str
    created_at: datetime
    updated_at: datetime
    message_count: int

# Chat Message  
class ChatMessage:
    id: str
    session_id: str
    user_message: str
    ai_response: str
    sources: List[dict]
    timestamp: datetime
    
# Knowledge Base Cache
class KnowledgeEntry:
    id: str
    title: str
    content_type: str  # "article" or "faq"
    url: str
    content: str
    last_updated: datetime
```

### 4. Business Logic
- **Question Processing**: Extract intent and key topics
- **Knowledge Retrieval**: Search relevant articles/FAQs
- **Context Assembly**: Build prompt with ZeroBugs mission + knowledge + question
- **Response Generation**: Use Gemini to generate educational response
- **Source Attribution**: Ensure all claims are attributed to sources
- **Session Management**: Track conversation history for context

## Frontend Integration Changes

### 1. Replace Mock API Calls in `ChatInterface.jsx`:
```javascript
// OLD: Mock setTimeout response
// NEW: Actual API call
const response = await fetch(`${BACKEND_URL}/api/chat/message`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: userMessage,
    session_id: currentSessionId
  })
});
```

### 2. Replace Mock Data Loading:
```javascript
// OLD: import { mockChatSessions } from './mockData'
// NEW: API call to fetch sessions
const sessions = await fetch(`${BACKEND_URL}/api/chat/sessions`);
```

### 3. Add Real-time Features:
- Loading states during LLM processing
- Error handling for API failures  
- Retry logic for failed requests
- Session persistence across page refreshes

## Integration Success Criteria
✅ **Knowledge Base**: Google Sheets data successfully integrated
✅ **LLM Responses**: Gemini generating educational, attributed responses  
✅ **Session Persistence**: Chat history saved and restored
✅ **Source Attribution**: All factual claims properly cited
✅ **Error Handling**: Graceful fallbacks for API failures
✅ **Performance**: Sub-3 second response times for most queries

## Testing Protocol
1. **Knowledge Base**: Test search accuracy across articles/FAQs
2. **LLM Integration**: Verify response quality and attribution  
3. **Chat Flow**: Test complete conversation scenarios
4. **Session Management**: Verify history persistence
5. **Error Scenarios**: Test API failures and edge cases