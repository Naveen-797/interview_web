from TTS.api import TTS

tts = TTS(model_name="tts_models/en/ljspeech/tacotron2-DDC")

tts.tts_to_file(
    text="Your AI interview simulator is working correctly.",
    file_path="output.wav"
)

print("Voice file created!")