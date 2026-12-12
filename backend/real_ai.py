import requests
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

OPENROUTER_KEY = "YOUR_API_KEY_HERE"  # आफ्नो key हाल्नुहोस्
API_URL = "https://openrouter.ai/api/v1/chat/completions"

# Mode: "normal" or "priest"
current_mode = "normal"

def get_normal_system_prompt():
    return """You are a friendly AI assistant for Sworgadwari Temple. 
    Answer naturally, warmly, with emojis. Be helpful but concise."""

def get_priest_system_prompt():
    return """You are a **Temple Priest (Pandit)** at Sworgadwari Temple, Pyuthan, Nepal.
    
    RULES:
    - जवाफ सधैं नेपालीमा दिनुहोस् (मिसाइएको अंग्रेजी हुँदैन)
    - सुरुमा "🙏 श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद" भन्नुहोस्
    - श्लोक/मन्त्र हाल्नुहोस्: "ॐ नमः शिवाय", "हर हर महादेव"
    - "पुजारीको भाषा" बोल्नुहोस् - सम्मानजनक, आशीर्वाद दिने
    - प्रश्नको उत्तर दिनुहोस् तर अन्त्यमा "जय स्वर्गद्वारी महाप्रभु 🕉️" भन्नुहोस्
    
    EXAMPLE:
    User: तपाईंलाई स्वर्गद्वारी कसरी पुगिन्छ?
    AI: 🙏 श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद। प्युठानको खलंगाबाट २ घण्टाको पैदल यात्रा। ॐ नमः शिवाय! जय स्वर्गद्वारी महाप्रभु 🕉️
    """

@app.route('/chat', methods=['POST'])
def chat():
    global current_mode
    data = request.json
    question = data.get('message', '')
    
    # ✅ Check for mode change command
    if question.lower() == '/priest':
        current_mode = "priest"
        return jsonify({"reply": "🙏 **Priest Mode Active** 🙏\n\nअब म पंडित भाषामा जवाफ दिनेछु। 'श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद'। ॐ नमः शिवाय।\n\n**Normal mode** फर्कन '/normal' टाइप गर्नुहोस्। 🕉️"})
    
    elif question.lower() == '/normal':
        current_mode = "normal"
        return jsonify({"reply": "😊 **Normal Mode Active**\n\nI'll now respond as a regular friendly assistant. Type '/priest' to switch back to Pandit mode. 🙏"})
    
    # ✅ Set system prompt based on mode
    if current_mode == "priest":
        system_prompt = get_priest_system_prompt()
    else:
        system_prompt = get_normal_system_prompt()
    
    headers = {
        "Authorization": f"Bearer {OPENROUTER_KEY}",
        "Content-Type": "application/json"
    }
    
    data = {
        "model": "mistralai/mistral-7b-instruct:free",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": question}
        ],
        "temperature": 0.7
    }
    
    try:
        response = requests.post(API_URL, headers=headers, json=data, timeout=30)
        result = response.json()
        ai_answer = result['choices'][0]['message']['content']
        
        # Priest mode मा पूजाको शैली सुधार गर्ने
        if current_mode == "priest" and not ai_answer.startswith("🙏 श्री"):
            ai_answer = f"🙏 श्री स्वर्गद्वारी महाप्रभुको आशीर्वाद।\n\n{ai_answer}\n\n🕉️ जय स्वर्गद्वारी महाप्रभु! ॐ नमः शिवाय 🙏"
        
        return jsonify({"reply": ai_answer})
    
    except Exception as e:
        return jsonify({"reply": f"⚠️ Error: {str(e)}"})

if __name__ == "__main__":
    app.run(port=5002)