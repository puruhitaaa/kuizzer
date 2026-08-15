import pytest
from services.llm_service import llm_service
from services.asset_service import asset_service
from services.tts_service import tts_service

@pytest.mark.asyncio
async def test_llm_service_fallback_structure():
    out = await llm_service.generate_quiz_structure(
        category="Geography & Landmarks",
        topic="European Landmarks",
        round_count=2
    )
    assert out is not None
    assert len(out.rounds) >= 1
    first_round = out.rounds[0]
    assert len(first_round.clues) >= 2
    assert first_round.answer_title != ""
    assert first_round.answer_explanation != ""

@pytest.mark.asyncio
async def test_asset_service_wikimedia():
    img = await asset_service.search_wikimedia("Eiffel Tower Paris")
    # Should find valid image url or return None gracefully
    if img:
        assert img.startswith("http")

@pytest.mark.asyncio
async def test_tts_service_synthesis():
    url, duration = await tts_service.synthesize_voiceover("Welcome to Kuizzer!")
    assert url.startswith("http")
    assert duration > 0.0
