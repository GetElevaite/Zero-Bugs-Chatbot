#!/usr/bin/env python3
"""
ZeroBugs Chatbot Backend API Test Suite
Tests all backend endpoints for the ZeroBugs chatbot application.
"""

import asyncio
import aiohttp
import json
import uuid
from datetime import datetime
from typing import Dict, Any, List
import sys
import os

# Add backend directory to path for imports
sys.path.append('/app/backend')

class ZeroBugsAPITester:
    def __init__(self):
        # Use the production URL from frontend/.env
        self.base_url = "https://ecofriendlypest.preview.emergentagent.com/api"
        self.session = None
        self.test_session_id = None
        self.test_results = []
        
    async def setup(self):
        """Setup HTTP session for testing"""
        self.session = aiohttp.ClientSession(
            timeout=aiohttp.ClientTimeout(total=30),
            headers={'Content-Type': 'application/json'}
        )
        
    async def cleanup(self):
        """Cleanup HTTP session"""
        if self.session:
            await self.session.close()
            
    def log_test(self, test_name: str, success: bool, details: str = "", response_data: Any = None):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"   Details: {details}")
        if response_data and isinstance(response_data, dict):
            print(f"   Response keys: {list(response_data.keys())}")
        print()
        
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details,
            "timestamp": datetime.utcnow().isoformat()
        })
        
    async def test_health_check(self):
        """Test GET /api/ health check endpoint"""
        try:
            async with self.session.get(f"{self.base_url}/") as response:
                if response.status == 200:
                    data = await response.json()
                    expected_keys = ["message", "status", "timestamp"]
                    
                    if all(key in data for key in expected_keys):
                        if data["status"] == "healthy":
                            self.log_test("Health Check", True, f"API is healthy, timestamp: {data.get('timestamp')}", data)
                            return True
                        else:
                            self.log_test("Health Check", False, f"Status not healthy: {data['status']}")
                    else:
                        self.log_test("Health Check", False, f"Missing expected keys. Got: {list(data.keys())}")
                else:
                    self.log_test("Health Check", False, f"HTTP {response.status}: {await response.text()}")
                    
        except Exception as e:
            self.log_test("Health Check", False, f"Exception: {str(e)}")
            
        return False
        
    async def test_create_session(self):
        """Test POST /api/chat/sessions - Create new chat session"""
        try:
            payload = {"title": "Test Session for ZeroBugs API"}
            
            async with self.session.post(
                f"{self.base_url}/chat/sessions", 
                params={"title": payload["title"]}
            ) as response:
                
                if response.status == 200:
                    data = await response.json()
                    expected_keys = ["id", "title", "created_at", "updated_at", "message_count"]
                    
                    if all(key in data for key in expected_keys):
                        self.test_session_id = data["id"]
                        self.log_test("Create Session", True, f"Session created with ID: {self.test_session_id}", data)
                        return True
                    else:
                        self.log_test("Create Session", False, f"Missing expected keys. Got: {list(data.keys())}")
                else:
                    error_text = await response.text()
                    self.log_test("Create Session", False, f"HTTP {response.status}: {error_text}")
                    
        except Exception as e:
            self.log_test("Create Session", False, f"Exception: {str(e)}")
            
        return False
        
    async def test_get_sessions(self):
        """Test GET /api/chat/sessions - Get all chat sessions"""
        try:
            async with self.session.get(f"{self.base_url}/chat/sessions") as response:
                if response.status == 200:
                    data = await response.json()
                    
                    if isinstance(data, list):
                        session_count = len(data)
                        if session_count > 0:
                            # Check first session structure
                            first_session = data[0]
                            expected_keys = ["id", "title", "created_at", "updated_at", "message_count"]
                            
                            if all(key in first_session for key in expected_keys):
                                self.log_test("Get Sessions", True, f"Retrieved {session_count} sessions", {"count": session_count, "sample": first_session})
                                return True
                            else:
                                self.log_test("Get Sessions", False, f"Session missing expected keys. Got: {list(first_session.keys())}")
                        else:
                            self.log_test("Get Sessions", True, "No sessions found (empty list)", {"count": 0})
                            return True
                    else:
                        self.log_test("Get Sessions", False, f"Expected list, got: {type(data)}")
                else:
                    error_text = await response.text()
                    self.log_test("Get Sessions", False, f"HTTP {response.status}: {error_text}")
                    
        except Exception as e:
            self.log_test("Get Sessions", False, f"Exception: {str(e)}")
            
        return False
        
    async def test_chat_message(self):
        """Test POST /api/chat/message - Send chat message"""
        if not self.test_session_id:
            # Create a session first
            await self.test_create_session()
            
        if not self.test_session_id:
            self.log_test("Chat Message", False, "No session ID available for testing")
            return False
            
        try:
            payload = {
                "message": "Is ZeroBugs safe for pets?",
                "session_id": self.test_session_id
            }
            
            async with self.session.post(
                f"{self.base_url}/chat/message",
                json=payload
            ) as response:
                
                if response.status == 200:
                    data = await response.json()
                    expected_keys = ["id", "message", "response", "sources", "timestamp", "session_id"]
                    
                    if all(key in data for key in expected_keys):
                        response_length = len(data["response"])
                        sources_count = len(data["sources"])
                        
                        # Check if we got a meaningful response
                        if response_length > 10 and data["session_id"] == self.test_session_id:
                            self.log_test("Chat Message", True, 
                                        f"Got response ({response_length} chars) with {sources_count} sources", 
                                        {"response_preview": data["response"][:100] + "...", "sources_count": sources_count})
                            return True
                        else:
                            self.log_test("Chat Message", False, f"Response too short ({response_length} chars) or wrong session ID")
                    else:
                        self.log_test("Chat Message", False, f"Missing expected keys. Got: {list(data.keys())}")
                else:
                    error_text = await response.text()
                    self.log_test("Chat Message", False, f"HTTP {response.status}: {error_text}")
                    
        except Exception as e:
            self.log_test("Chat Message", False, f"Exception: {str(e)}")
            
        return False
        
    async def test_knowledge_search(self):
        """Test GET /api/knowledge/search - Search knowledge base"""
        test_queries = [
            {"q": "pets", "type": "all", "limit": 3},
            {"q": "bed bugs", "type": "faq", "limit": 2},
            {"q": "pesticide", "type": "article", "limit": 5}
        ]
        
        success_count = 0
        
        for query_params in test_queries:
            try:
                async with self.session.get(
                    f"{self.base_url}/knowledge/search",
                    params=query_params
                ) as response:
                    
                    if response.status == 200:
                        data = await response.json()
                        expected_keys = ["articles", "faqs"]
                        
                        if all(key in data for key in expected_keys):
                            articles_count = len(data["articles"])
                            faqs_count = len(data["faqs"])
                            total_results = articles_count + faqs_count
                            
                            query_str = f"q='{query_params['q']}', type='{query_params['type']}'"
                            
                            if total_results > 0:
                                self.log_test(f"Knowledge Search ({query_str})", True, 
                                            f"Found {articles_count} articles, {faqs_count} FAQs", 
                                            {"total_results": total_results})
                                success_count += 1
                            else:
                                self.log_test(f"Knowledge Search ({query_str})", True, 
                                            "No results found (valid empty response)", 
                                            {"total_results": 0})
                                success_count += 1
                        else:
                            self.log_test(f"Knowledge Search ({query_str})", False, 
                                        f"Missing expected keys. Got: {list(data.keys())}")
                    else:
                        error_text = await response.text()
                        self.log_test(f"Knowledge Search ({query_str})", False, 
                                    f"HTTP {response.status}: {error_text}")
                        
            except Exception as e:
                self.log_test(f"Knowledge Search ({query_params['q']})", False, f"Exception: {str(e)}")
                
        return success_count == len(test_queries)
        
    async def test_session_messages(self):
        """Test GET /api/chat/sessions/{session_id}/messages - Get session messages"""
        if not self.test_session_id:
            self.log_test("Session Messages", False, "No session ID available for testing")
            return False
            
        try:
            async with self.session.get(
                f"{self.base_url}/chat/sessions/{self.test_session_id}/messages"
            ) as response:
                
                if response.status == 200:
                    data = await response.json()
                    
                    if "messages" in data and isinstance(data["messages"], list):
                        message_count = len(data["messages"])
                        
                        if message_count > 0:
                            # Check first message structure
                            first_message = data["messages"][0]
                            expected_keys = ["id", "session_id", "user_message", "ai_response", "timestamp"]
                            
                            if all(key in first_message for key in expected_keys):
                                self.log_test("Session Messages", True, 
                                            f"Retrieved {message_count} messages for session", 
                                            {"message_count": message_count})
                                return True
                            else:
                                self.log_test("Session Messages", False, 
                                            f"Message missing expected keys. Got: {list(first_message.keys())}")
                        else:
                            self.log_test("Session Messages", True, 
                                        "No messages in session (valid empty response)", 
                                        {"message_count": 0})
                            return True
                    else:
                        self.log_test("Session Messages", False, 
                                    f"Expected 'messages' list, got: {list(data.keys()) if isinstance(data, dict) else type(data)}")
                else:
                    error_text = await response.text()
                    self.log_test("Session Messages", False, f"HTTP {response.status}: {error_text}")
                    
        except Exception as e:
            self.log_test("Session Messages", False, f"Exception: {str(e)}")
            
        return False
        
    async def test_delete_session(self):
        """Test DELETE /api/chat/sessions/{session_id} - Delete session"""
        if not self.test_session_id:
            self.log_test("Delete Session", False, "No session ID available for testing")
            return False
            
        try:
            async with self.session.delete(
                f"{self.base_url}/chat/sessions/{self.test_session_id}"
            ) as response:
                
                if response.status == 200:
                    data = await response.json()
                    
                    if "message" in data and "deleted" in data["message"].lower():
                        self.log_test("Delete Session", True, f"Session {self.test_session_id} deleted successfully", data)
                        return True
                    else:
                        self.log_test("Delete Session", False, f"Unexpected response: {data}")
                elif response.status == 404:
                    self.log_test("Delete Session", False, "Session not found (404)")
                else:
                    error_text = await response.text()
                    self.log_test("Delete Session", False, f"HTTP {response.status}: {error_text}")
                    
        except Exception as e:
            self.log_test("Delete Session", False, f"Exception: {str(e)}")
            
        return False
        
    async def run_all_tests(self):
        """Run all API tests in sequence"""
        print("🚀 Starting ZeroBugs Chatbot Backend API Tests")
        print(f"🌐 Testing against: {self.base_url}")
        print("=" * 60)
        
        await self.setup()
        
        try:
            # Test sequence
            tests = [
                ("Health Check", self.test_health_check),
                ("Create Session", self.test_create_session),
                ("Get Sessions", self.test_get_sessions),
                ("Chat Message", self.test_chat_message),
                ("Knowledge Search", self.test_knowledge_search),
                ("Session Messages", self.test_session_messages),
                ("Delete Session", self.test_delete_session),
            ]
            
            passed = 0
            total = len(tests)
            
            for test_name, test_func in tests:
                print(f"🧪 Running: {test_name}")
                success = await test_func()
                if success:
                    passed += 1
                print("-" * 40)
                
            # Summary
            print("=" * 60)
            print(f"📊 TEST SUMMARY: {passed}/{total} tests passed")
            
            if passed == total:
                print("🎉 All tests passed! ZeroBugs API is working correctly.")
                return True
            else:
                print(f"⚠️  {total - passed} test(s) failed. Check details above.")
                return False
                
        finally:
            await self.cleanup()

async def main():
    """Main test runner"""
    tester = ZeroBugsAPITester()
    success = await tester.run_all_tests()
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    asyncio.run(main())