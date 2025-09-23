from fastapi import FastAPI, HTTPException, Depends
from prisma import Prisma
from pydantic import BaseModel
import random
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()
db = Prisma()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------
# 啟動 & 關閉事件
# -----------------------
@app.on_event("startup")
async def startup():
    await db.connect()

@app.on_event("shutdown")
async def shutdown():
    await db.disconnect()

# -----------------------
# Pydantic Schemas
# -----------------------
class UserCreate(BaseModel):
    account: str
    password: str

class ChecklistItemCreate(BaseModel):
    text: str

class AnswerCreate(BaseModel):
    text: str

class FeedbackCreate(BaseModel):
    text: str

# -----------------------
# User APIs
# -----------------------
@app.post("/auth/signup")
async def signup(user: UserCreate):
    existing = await db.user.find_unique(where={"account": user.account})
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")
    new_user = await db.user.create(data={"account": user.account, "password": user.password})
    return {"id": new_user.id, "account": new_user.account}

@app.post("/auth/login")
async def login(user: UserCreate):
    db_user = await db.user.find_unique(where={"account": user.account})
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")
    if db_user.password != user.password:
        raise HTTPException(status_code=401, detail="Wrong password")
    # 這裡簡化：直接回傳假 token（正式應該用 JWT）
    return {
        "token": f"fake-jwt-for-{db_user.account}",
        "id": db_user.id,
        "account": db_user.account
    }

@app.get("/users")
async def get_users():
    users = await db.user.find_many()
    return users

# -----------------------
# Checklist APIs
# -----------------------
@app.get("/checklist/{user_id}")
async def get_checklist(user_id: int):
    items = await db.checklistitem.find_many(where={"userId": user_id})
    return items

@app.post("/checklist/{user_id}")
async def add_checklist_item(user_id: int, item: ChecklistItemCreate):
    await db.checklistitem.create(
        data={"text": item.text, "userId": user_id}
    )
    items = await db.checklistitem.find_many(where={"userId": user_id})
    return items

@app.delete("/checklist/{item_id}")
async def delete_checklist_item(item_id: int):
    deleted = await db.checklistitem.delete(where={"id": item_id})
    items = await db.checklistitem.find_many(where={"userId": deleted.userId})
    return items

@app.put("/checklist/{item_id}")
async def update_checklist_item(item_id: int, item: ChecklistItemCreate):
    updated = await db.checklistitem.update(
        where={"id": item_id},
        data={"text": item.text}
    )
    items = await db.checklistitem.find_many(where={"userId": updated.userId})
    return items

# -----------------------
# Question APIs
# -----------------------
@app.get("/questions")
async def get_questions():
    questions = await db.question.find_many()
    return questions

@app.get("/questions/{id}")
async def get_question(id: int):
    q = await db.question.find_unique(where={"id": id})
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")
    return q

@app.get("/questions/random")
async def get_random_question():
    questions = await db.question.find_many()
    if not questions:
        raise HTTPException(status_code=404, detail="No questions available")
    return random.choice(questions)

# -----------------------
# Answer APIs
# -----------------------
@app.post("/answers")
async def submit_answer(answer: AnswerCreate):
    # TODO: 之後可以把答案存到 DB
    return {"status": "saved", "answer": answer.text}

# -----------------------
# Feedback APIs
# -----------------------
@app.post("/feedback")
async def give_feedback(answer: FeedbackCreate):
    text = answer.text
    if "help" in text.lower():
        return {"feedback": "Good start, but add more details."}
    return {"feedback": "Nice answer!"}

@app.get("/")
async def root():
    return {"message": "Backend is running"}

