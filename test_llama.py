import ollama

print("Sending request to Ollama...")

response = ollama.chat(
    model="llama3",
    messages=[
        {
            "role": "user",
            "content": "Ask me one interview question for a software engineer."
        }
    ]
)

print("Response received:")
print(response['message']['content'])