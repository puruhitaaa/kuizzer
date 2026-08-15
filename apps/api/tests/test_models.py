import pytest
from models.quiz import (
    VideoProps,
    QuizRoundProps,
    ClueItemProps,
    CountdownProps,
    AnswerProps,
    QuizGenerateRequest,
)

def test_video_props_validation():
    props = VideoProps(
        id="test-quiz-1",
        title="Test Quiz",
        category="Geography & Flags",
        aspectRatio="9:16",
        fps=30,
        width=1080,
        height=1920,
        totalDurationInFrames=420,
        rounds=[
            QuizRoundProps(
                roundNumber=1,
                totalRounds=1,
                questionText="Guess the country!",
                categoryBadge="Geography",
                layoutType="sequential-clues",
                durationInFrames=420,
                clues=[
                    ClueItemProps(
                        id="c1",
                        clueNumber=1,
                        text="Hint 1",
                        imageUrl="https://example.com/img1.jpg",
                        appearFrameOffset=30,
                    ),
                    ClueItemProps(
                        id="c2",
                        clueNumber=2,
                        text="Hint 2",
                        imageUrl="https://example.com/img2.jpg",
                        appearFrameOffset=80,
                    ),
                ],
                countdown=CountdownProps(
                    durationInSeconds=5,
                    startFrameOffset=180,
                ),
                answer=AnswerProps(
                    title="Canada 🇨🇦",
                    explanation="Second largest country by land area.",
                    imageUrl="https://example.com/ans.jpg",
                    revealFrameOffset=330,
                ),
            )
        ],
    )

    json_str = props.model_dump_json()
    assert "test-quiz-1" in json_str
    assert "Canada 🇨🇦" in json_str

    deserialized = VideoProps.model_validate_json(json_str)
    assert deserialized.id == "test-quiz-1"
    assert len(deserialized.rounds) == 1
    assert deserialized.rounds[0].clues[0].clueNumber == 1

def test_quiz_generate_request():
    req = QuizGenerateRequest(
        category="Animals & Nature",
        roundCount=3,
        aspectRatio="9:16",
        voiceId="en-US-ChristopherNeural",
        countdownSeconds=5,
    )
    assert req.roundCount == 3
    assert req.aspectRatio == "9:16"
