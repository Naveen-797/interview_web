import whisper

print("Loading Whisper model...")

model = whisper.load_model("base")

print("Model loaded successfully!")

result = model.transcribe("output.wav")

print("Transcription:")
print(result["text"])