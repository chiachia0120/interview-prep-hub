from fastapi import FastAPI

app = FastAPI()

# -----------------------
# User APIs
# -----------------------
fake_users = [{"id": 1, "name": "Alice"}]

@app.get("/users")
def get_users():
    return fake_users

# -----------------------
# Question APIs
# -----------------------
fake_questions = [
    {"id": 1, "text": "Why do you want to study medicine?"},
    {"id": 2, "text": "Tell me about a time you solved a problem."}
]

@app.get("/questions")
def get_questions():
    return fake_questions

@app.get("/questions/{id}")
def get_question(id: int):
    return next((q for q in fake_questions if q["id"] == id), {"error": "Not found"})

# -----------------------
# Answer APIs
# -----------------------
@app.post("/answers")
def submit_answer(answer: dict):
    return {"status": "saved", "answer": answer}

# -----------------------
# Feedback APIs
# -----------------------
@app.post("/feedback")
def give_feedback(answer: dict):
    text = answer.get("text", "")
    if "help" in text.lower():
        return {"feedback": "Good start, but add more details."}
    return {"feedback": "Nice answer!"}