import pytest
from httpx import AsyncClient, ASGITransport
from main import app

@pytest.mark.asyncio
async def test_healthcheck():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/health")
        assert res.status_code == 200
        data = res.json()
        assert data["status"] == "healthy"

@pytest.mark.asyncio
async def test_generate_quiz_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        payload = {
            "category": "Geography & Landmarks",
            "roundCount": 1,
            "aspectRatio": "9:16",
            "voiceId": "en-US-ChristopherNeural",
            "countdownSeconds": 5,
            "layoutType": "sequential-clues"
        }
        res = await client.post("/api/quizzes/generate", json=payload)
        assert res.status_code == 200
        data = res.json()
        assert "id" in data
        assert len(data["rounds"]) == 1
        assert data["aspectRatio"] == "9:16"

        quiz_id = data["id"]
        # Fetch by ID
        get_res = await client.get(f"/api/quizzes/{quiz_id}")
        assert get_res.status_code == 200
        assert get_res.json()["id"] == quiz_id

@pytest.mark.asyncio
async def test_videos_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/api/videos")
        assert res.status_code == 200
        assert isinstance(res.json(), list)
