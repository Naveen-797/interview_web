from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import ollama
import whisper
from TTS.api import TTS

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Home route
# -----------------------------
@app.get("/")
def home():
    return {"message": "AI Interview Simulator API Running"}


# -----------------------------
# Generate Interview Question
# -----------------------------
@app.get("/interview-question")
def interview_question():

    try:
        response = ollama.chat(
            model="llama3",
            messages=[
                {
                    "role": "user",
                    "content": "Ask one technical interview question for a software engineer."
                }
            ]
        )
    except Exception as e:
        return {"error": f"Ollama error: {str(e)}"}

    return {"question": response["message"]["content"]}


# -----------------------------
# Answer Evaluation
# -----------------------------
class InterviewAnswer(BaseModel):
    question: str
    answer: str


@app.post("/evaluate-answer")
def evaluate_answer(data: InterviewAnswer):

    prompt = f"""
    You are a technical interviewer.

    Question:
    {data.question}

    Candidate Answer:
    {data.answer}

    Evaluate the answer and give:
    1. Score out of 10
    2. Short feedback
    """

    try:
        response = ollama.chat(
            model="llama3",
            messages=[{"role": "user", "content": prompt}]
        )
    except Exception as e:
        return {"error": f"Ollama error: {str(e)}"}

    return {"evaluation": response["message"]["content"]}


# -----------------------------
# Speech to Text
# -----------------------------
# Lazy load whisper
whisper_model = None


@app.post("/speech-to-text")
def speech_to_text(file_path: str):
    global whisper_model
    if whisper_model is None:
        import whisper
        whisper_model = whisper.load_model("base")
    try:
        result = whisper_model.transcribe(file_path)
    except Exception as e:
        return {"error": f"Whisper error: {str(e)}"}
    return {"text": result["text"]}


# -----------------------------
# Text to Speech
# -----------------------------
# Lazy load TTS
tts = None


@app.post("/speak")
def speak(text: str):
    global tts
    if tts is None:
        from TTS.api import TTS
        tts = TTS(model_name="tts_models/en/ljspeech/tacotron2-DDC")
    file_path = "response.wav"
    try:
        tts.tts_to_file(text=text, file_path=file_path)
    except Exception as e:
        return {"error": f"TTS error: {str(e)}"}
    return {"audio_file": file_path}

AI_NAMES = ["Sophia", "Maya", "Rachel", "Emma"]

class NextRequest(BaseModel):
    history: list[str]
    prev_speaker: str
    topic: str = "Artificial Intelligence replacing human jobs"

@app.post("/next-ai-response")
def next_ai_response(data: NextRequest):
    import random
    name = random.choice(AI_NAMES)
    conversation = "\\n".join(data.history[-5:]) if data.history else ""
    prompt = f"""
Topic: {data.topic}

Recent conversation:
{conversation}

Previous speaker: {data.prev_speaker}

You are {name}. Start your response with 'I agree with...', 'I disagree...', 'I partially agree...' or similar to connect naturally. Discuss AI replacing human jobs. Keep response 150-250 words. Make it sound like a group discussion participant.
"""
    try:
        result = ollama.chat(
            model="llama3",
            messages=[{"role": "user", "content": prompt}]
        )
        response = result["message"]["content"]
    except Exception as e:
        return {"error": f"Ollama error: {str(e)}"}

    return {"speaker": name.lower(), "text": response}

class UserRequest(BaseModel):
    text: str
    history: list[str]
    topic: str = "Artificial Intelligence replacing human jobs"

@app.post("/process-user")
def process_user(data: UserRequest):
    # Append user to history for context
    data.history.append(f"Alex (User): {data.text}")
    # Generate next AI response
    next_data = NextRequest(history=data.history, prev_speaker="Alex", topic=data.topic)
    return next_ai_response(next_data)



# -----------------------------
# Group Discussion Request Model
# -----------------------------
class GDTopic(BaseModel):
    topic: str
    participants: int


# -----------------------------
# Dynamic Group Discussion
# -----------------------------
@app.post("/init-discussion")
def init_discussion():
    responses = {
        "alex": """Thank you for having me, I'm excited to be part of this discussion. My name is Alex, and I'll be representing Participant 1. As we dive into the topic of Artificial Intelligence replacing human jobs, I want to start by acknowledging that this is a complex and multifaceted issue. Personally, I've always been fascinated by the potential of AI to transform industries and improve our daily lives. However, I also understand the concerns around job displacement and the impact it may have on society. As we explore this topic, I'd like to frame the discussion by posing a few questions: * What are some of the most significant industries or jobs that are already being impacted by AI, and what are the implications for those workers? * Can AI truly replace human judgment, empathy, and creativity, or are there certain aspects of human work that are uniquely valuable? * How can we prepare and support workers who may be affected by AI-driven job displacement, and what role should education and training play in this process? I'd love to hear from my fellow participants and our facilitator on these questions, and I'm excited to see where the discussion takes us.""",
        "sophia": '"Thanks, Alex, for setting the tone and posing some thought-provoking questions. I\\'m Sophia, Participant 2, and I\\'ll be contributing to the discussion. As someone who has worked in the tech industry for several years, I\\'ve seen firsthand the rapid pace of innovation and the impact it can have on the job market. I agree that AI has the potential to transform industries and improve our daily lives, but I also believe that it\\'s crucial to acknowledge the potential consequences of job displacement. In my opinion, the most significant industries or jobs that are already being impacted by AI are those that involve repetitive tasks, such as data entry, bookkeeping, or customer service. These tasks can be easily automated, which can lead to a loss of jobs for those who are not equipped to adapt to the changing landscape. Regarding your second question, Alex, I think AI can certainly augment human capabilities, but it\\'s unlikely to replace human judgment, empathy, and creativity entirely. While AI can process vast amounts of data and perform tasks with precision, it lacks the human touch that is essential for building relationships, resolving complex issues, or making nuanced decisions. In terms of preparing and supporting workers who may be affected by AI-driven job displacement, I believe that education and training will play a critical role. We need to invest in re-skilling and up-skilling programs that help workers develop the skills they need to thrive in an AI-driven economy. Additionally, we should focus on creating a safety net that provides support for workers who may be displaced, such as retraining programs, career counseling, and financial assistance. I\\'d like to add another layer to this discussion. As we think about the implications of AI on the job market, we should also consider the societal implications. How will AI affect the distribution of wealth, the structure of our social safety nets, and the very fabric of our communities? These are important questions that require careful consideration and collective action to ensure that we create a future that benefits everyone, not just a select few."',
        "maya": '"Thanks, Alex and Sophia, for setting the stage for this important discussion. I\\'m Maya, Participant 3, and I\\'ll be sharing my thoughts. As someone who has worked in the social services sector, I\\'ve seen firsthand the impact that AI can have on vulnerable populations. I think it\\'s crucial that we consider the intersection of AI and social justice. While AI has the potential to automate many tasks, it also has the potential to exacerbate existing social and economic inequalities. For example, AI-powered hiring tools may perpetuate biases, leading to even more unequal access to job opportunities. Similarly, AI-driven predictive policing may disproportionately target certain communities, further entrenching systemic racism. In terms of preparing and supporting workers who may be affected by AI-driven job displacement, I agree that education and training are essential. However, I also believe that we need to think more broadly about the social and economic implications of AI. We need to ensure that the benefits of AI-driven economic growth are shared equitably, and that the costs are not disproportionately borne by certain communities. One potential solution is to focus on creating more inclusive and equitable AI systems from the outset. This could involve incorporating diverse perspectives and data sources into AI development, as well as implementing robust bias detection and mitigation tools. Another important consideration is the need for policymakers and industry leaders to prioritize re-skilling and up-skilling programs that are tailored to the needs of underrepresented groups. We need to make sure that everyone has access to the training and resources they need to adapt to an AI-driven economy. Ultimately, I believe that AI has the potential to be a powerful tool for good, but only if we approach its development and deployment with a commitment to social justice and equity. We need to ensure that AI benefits everyone, not just the privileged few."',
        "rachel": '"Thanks, Alex, Sophia, and Maya, for the thought-provoking discussion so far. I\\'m Rachel, Participant 4, and I\\'ll be sharing my thoughts. As someone who\\'s worked in the healthcare industry, I\\'ve seen firsthand the impact that AI can have on patient care and outcomes. I agree that AI has the potential to transform industries and improve our daily lives, but I also believe that we need to consider the human aspect of healthcare. While AI can process vast amounts of data and help with diagnosis, it\\'s unlikely to replace the human touch that\\'s essential for building trust and empathy with patients. In terms of preparing and supporting workers who may be affected by AI-driven job displacement, I think we need to focus on creating a more human-centered approach to healthcare. This means investing in programs that promote bedside manner, emotional intelligence, and communication skills. These are the qualities that set healthcare professionals apart and make them invaluable to patients. Another important consideration is the need to prioritize diversity and inclusion in AI development. As Maya pointed out, AI systems are only as good as the data they\\'re trained on, and if that data is biased or lacking in diversity, then so will the AI. We need to make sure that AI systems are designed with diverse perspectives and experiences in mind, and that they\\'re tested and validated across different populations. Finally, I think we need to think more critically about the role that AI will play in healthcare. While it\\'s true that AI can help with diagnosis and treatment, it\\'s also important to recognize that AI is not a replacement for human judgment. We need to make sure that AI is being used in a way that complements human expertise, rather than replacing it. Overall, I believe that AI has the potential to be a powerful tool for good in healthcare, but only if we approach its development and deployment with a commitment to diversity, inclusion, and human-centered care."',
        "emma": 'Thank you, Alex, Sophia, Maya, and Rachel, for the thought-provoking discussion so far. I\\'m Emma, Participant 5, and I\\'ll be sharing my thoughts. As someone who\\'s worked in the creative industry, I\\'ve seen firsthand the impact that AI can have on artistic expression and innovation. I agree that AI has the potential to augment human capabilities, but I also think it\\'s crucial to acknowledge the potential consequences of job displacement in the creative sector. While AI can generate music, art, and writing, it\\'s unlikely to replace the human touch that\\'s essential for emotional resonance, nuance, and creativity. In terms of preparing and supporting workers who may be affected by AI-driven job displacement, I believe that we need to focus on developing skills that are complementary to AI, such as storytelling, empathy, and emotional intelligence. These are the qualities that set humans apart and make them invaluable to audiences. Another important consideration is the need to prioritize creative expression and innovation in AI development. As Rachel pointed out, AI systems are only as good as the data they\\'re trained on, and if that data is biased or lacking in diversity, then so will the AI. We need to make sure that AI systems are designed with diverse perspectives and experiences in mind, and that they\\'re tested and validated across different populations. Finally, I think we need to think more critically about the role that AI will play in shaping our cultural narrative. While it\\'s true that AI can help with content creation, it\\'s also important to recognize that AI is not a replacement for human storytelling. We need to make sure that AI is being used in a way that complements human creativity, rather than replacing it. Overall, I believe that AI has the potential to be a powerful tool for good in the creative sector, but only if we approach its development and deployment with a commitment to diversity, inclusion, and creative expression.'
    }
    return responses

