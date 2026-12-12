from transformers import pipeline
import sys

print("Loading AI... (first time 2-3 minutes)")


chatbot = pipeline("text2text-generation", model="google/flan-t5-small")

def ask_ai(question):
    # Temple को बारेमा context दिने
    context = """Sworgadwari Temple is in Pyuthan district, Lumbini Province, Nepal. 
    It is a Hindu temple dedicated to Lord Shiva, established by Swami Kripasharananda.
    Temple timings: 4 AM to 8 PM. Aarti at 6 AM and 6 PM."""
    
    prompt = f"""Context: {context}
    Question: {question}
    Answer:"""
    
    result = chatbot(prompt, max_length=150, temperature=0.5)
    return result[0]['generated_text']

if __name__ == "__main__":
    if len(sys.argv) > 1:
        answer = ask_ai(sys.argv[1])
        print(answer)
    else:
        print("Usage: python3 smart_chatbot.py 'your question'")