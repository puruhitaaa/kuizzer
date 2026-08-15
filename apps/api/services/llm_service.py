import json
import httpx
from typing import List, Optional
from pydantic import BaseModel, Field
from config import settings

class LLMClue(BaseModel):
    clue_number: int
    hint_text: str
    image_search_query: str

class LLMRound(BaseModel):
    round_number: int
    question_text: str
    category_badge: str
    clues: List[LLMClue] = Field(min_length=2, max_length=4)
    answer_title: str
    answer_explanation: str
    answer_image_query: str
    voiceover_intro: str
    voiceover_reveal: str

class LLMQuizOutput(BaseModel):
    title: str
    category: str
    rounds: List[LLMRound]

class LLMService:
    @staticmethod
    def _build_prompt(category: str, topic: Optional[str], round_count: int) -> str:
        return f"""You are an expert video quiz creator specializing in viral TikTok/YouTube Shorts trivia.
Create a structured {round_count}-round audio-visual quiz on the category "{category}" (Specific topic: "{topic or category}").

For each round:
1. Provide a catchy questionText (e.g., "Guess the country from 3 visual clues!").
2. Provide 3 progressive clues (from vague to obvious) with concise, punchy text and exact search queries for finding real photos.
3. Provide a definitive answer title (with relevant emoji), a fascinating 1-sentence trivia explanation ("Did you know?"), and an image search query for the answer.
4. Provide natural, energetic voiceover scripts for the intro and the answer reveal.

Respond STRICTLY with valid JSON matching this schema:
{{
  "title": "Short catchy title for the quiz",
  "category": "{category}",
  "rounds": [
    {{
      "round_number": 1,
      "question_text": "Guess the animal from these 3 clues!",
      "category_badge": "Wildlife",
      "clues": [
        {{
          "clue_number": 1,
          "hint_text": "Has distinctive black and white stripes",
          "image_search_query": "zebra pattern stripes savanna"
        }},
        {{
          "clue_number": 2,
          "hint_text": "Native to grasslands and savannas of Africa",
          "image_search_query": "african savanna grasslands landscape"
        }},
        {{
          "clue_number": 3,
          "hint_text": "Belongs to the equidae horse family",
          "image_search_query": "zebra herd running wild"
        }}
      ],
      "answer_title": "Zebra 🦓",
      "answer_explanation": "No two zebras have the exact same stripe pattern; each is as unique as a human fingerprint!",
      "answer_image_query": "zebra close up portrait wild",
      "voiceover_intro": "Can you guess this animal from three clues?",
      "voiceover_reveal": "It's the zebra! Their stripes are completely unique to each individual."
    }}
  ]
}}
"""

    @classmethod
    async def generate_with_gemini(cls, category: str, topic: Optional[str], round_count: int) -> Optional[LLMQuizOutput]:
        if not settings.GEMINI_API_KEY:
            return None

        # Google Gemini via Google AI Studio
        model = settings.GEMINI_MODEL or "gemini-1.5-flash"
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={settings.GEMINI_API_KEY}"
        
        prompt = cls._build_prompt(category, topic, round_count)
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "response_mime_type": "application/json",
                "temperature": 0.7,
            },
        }

        try:
            async with httpx.AsyncClient(timeout=25.0) as client:
                res = await client.post(url, json=payload)
                if res.status_code == 200:
                    data = res.json()
                    raw_text = data["candidates"][0]["content"]["parts"][0]["text"]
                    parsed = json.loads(raw_text)
                    return LLMQuizOutput.model_validate(parsed)
                else:
                    print(f"[LLMService] Gemini API returned status {res.status_code}: {res.text}")
        except Exception as e:
            print(f"[LLMService] Gemini call failed: {e}")
        return None

    @classmethod
    async def generate_with_groq(cls, category: str, topic: Optional[str], round_count: int) -> Optional[LLMQuizOutput]:
        if not settings.GROQ_API_KEY:
            return None

        url = "https://api.groq.com/openai/v1/chat/completions"
        headers = {"Authorization": f"Bearer {settings.GROQ_API_KEY}"}
        prompt = cls._build_prompt(category, topic, round_count)
        payload = {
            "model": "llama-3.3-70b-versatile",
            "messages": [
                {"role": "system", "content": "You are a specialized quiz JSON generator."},
                {"role": "user", "content": prompt}
            ],
            "response_format": {"type": "json_object"},
            "temperature": 0.7,
        }

        try:
            async with httpx.AsyncClient(timeout=20.0) as client:
                res = await client.post(url, json=payload, headers=headers)
                if res.status_code == 200:
                    data = res.json()
                    raw_text = data["choices"][0]["message"]["content"]
                    parsed = json.loads(raw_text)
                    return LLMQuizOutput.model_validate(parsed)
        except Exception as e:
            print(f"[LLMService] Groq call failed: {e}")
        return None

    @classmethod
    def generate_fallback_quiz(cls, category: str, topic: Optional[str], round_count: int) -> LLMQuizOutput:
        """
        High-quality rule-based fallback when no external API keys are configured.
        """
        fallback_templates = {
            "Geography & Landmarks": [
                {
                    "q": "Guess the Country from 3 Clues!",
                    "badge": "Geography",
                    "clues": [
                        ("Famous for the Colosseum & ancient ruins", "rome colosseum ancient italy"),
                        ("Known for pizza, pasta, and espresso", "italian pizza wood fired fresh"),
                        ("Boot-shaped peninsula in Southern Europe", "italy map coast mediterranean"),
                    ],
                    "ans": "Italy 🇮🇹",
                    "fact": "Italy has more UNESCO World Heritage sites than any other country on Earth with 59 registered locations!",
                    "img": "italy amalfi coast colorful houses",
                    "intro": "Can you guess this famous European country?",
                    "reveal": "It's Italy! Home to incredible food, art, and history.",
                },
                {
                    "q": "Guess the Country from 3 Clues!",
                    "badge": "Geography",
                    "clues": [
                        ("Land of the Rising Sun & Cherry Blossoms", "japan mount fuji cherry blossom"),
                        ("Famous for bullet trains and anime", "shinkansen bullet train tokyo"),
                        ("Capital city is Tokyo", "tokyo skyline night neon"),
                    ],
                    "ans": "Japan 🇯🇵",
                    "fact": "Japan consists of 6,852 islands, with four main islands making up 97% of the total land area!",
                    "img": "japan kyoto temple pagoda",
                    "intro": "Can you guess this island nation in East Asia?",
                    "reveal": "It's Japan! Famous for its blend of ancient tradition and futuristic technology.",
                },
                {
                    "q": "Guess the Landmark from 3 Clues!",
                    "badge": "Landmarks",
                    "clues": [
                        ("Located in Agra, made of ivory-white marble", "taj mahal agra reflection pool"),
                        ("Built by Emperor Shah Jahan in memory of his wife", "taj mahal marble dome architecture"),
                        ("One of the New 7 Wonders of the World", "taj mahal sunrise golden light"),
                    ],
                    "ans": "Taj Mahal 🕌",
                    "fact": "The Taj Mahal changes color depending on the time of day, glowing pinkish in the morning and milky white in the evening!",
                    "img": "taj mahal india sunset stunning",
                    "intro": "Which world wonder is this?",
                    "reveal": "It's the Taj Mahal in Agra, India!",
                }
            ],
            "Animals & Nature": [
                {
                    "q": "Guess the Animal from 3 Clues!",
                    "badge": "Wildlife",
                    "clues": [
                        ("Largest land animal alive today", "african elephant herd walking savanna"),
                        ("Features a long versatile trunk and ivory tusks", "elephant trunk closeup textured"),
                        ("Can communicate using infrasound over miles", "elephant family watering hole"),
                    ],
                    "ans": "Elephant 🐘",
                    "fact": "An elephant's trunk contains over 40,000 individual muscles and can lift up to 700 pounds!",
                    "img": "african elephant golden hour portrait",
                    "intro": "Can you name this magnificent giant of the animal kingdom?",
                    "reveal": "It's the African Elephant! The largest living land animal.",
                },
                {
                    "q": "Guess the Marine Animal from 3 Clues!",
                    "badge": "Ocean Life",
                    "clues": [
                        ("Known as the King of the Arctic seas", "polar bear ice snow arctic ocean"),
                        ("Has black skin underneath transparent, hollow fur", "polar bear swimming clear water"),
                        ("Exceptional swimmer traveling hundreds of miles", "polar bear cub walking arctic"),
                    ],
                    "ans": "Polar Bear 🐻‍❄️",
                    "fact": "Polar bear fur is actually transparent and hollow; it appears white because it reflects visible light!",
                    "img": "polar bear majestically standing arctic ice",
                    "intro": "Can you guess this apex Arctic predator?",
                    "reveal": "It's the Polar Bear! Perfectly adapted to the frozen north.",
                },
            ]
        }

        selected_list = fallback_templates.get(category, fallback_templates["Geography & Landmarks"])
        rounds = []
        for i in range(min(round_count, len(selected_list))):
            item = selected_list[i]
            rounds.append(
                LLMRound(
                    round_number=i + 1,
                    question_text=item["q"],
                    category_badge=item["badge"],
                    clues=[
                        LLMClue(clue_number=j+1, hint_text=clue[0], image_search_query=clue[1])
                        for j, clue in enumerate(item["clues"])
                    ],
                    answer_title=item["ans"],
                    answer_explanation=item["fact"],
                    answer_image_query=item["img"],
                    voiceover_intro=item["intro"],
                    voiceover_reveal=item["reveal"],
                )
            )

        return LLMQuizOutput(
            title=f"{topic or category} Challenge",
            category=category,
            rounds=rounds
        )

    @classmethod
    async def generate_quiz_structure(cls, category: str, topic: Optional[str], round_count: int) -> LLMQuizOutput:
        """
        Orchestrates LLM generation with Gemini -> Groq -> Local Fallback.
        """
        # Try Gemini first
        res = await cls.generate_with_gemini(category, topic, round_count)
        if res:
            return res

        # Try Groq second
        res = await cls.generate_with_groq(category, topic, round_count)
        if res:
            return res

        # Use curated intelligent fallback
        return cls.generate_fallback_quiz(category, topic, round_count)

llm_service = LLMService()
