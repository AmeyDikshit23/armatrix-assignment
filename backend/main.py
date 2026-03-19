from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# 1. Enable CORS (Critical for Frontend-Backend communication)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Define the Team Member structure
class TeamMember(BaseModel):
    id: int
    name: str
    role: str
    bio: str
    imageUrl: str
    linkedIn: str

# 3. Our temporary "Database" (A simple list)
team_db = [
    {
        "id": 1,
        "name": "Vishrant Dave",
        "role": "Co-Founder & CEO",
        "bio": "IIT Kanpur alumnus leading Armatrix in building hyper-redundant robotic systems for industrial safety.",
        "imageUrl": "https://image2url.com/r2/default/images/1773836015016-d6ea4637-0495-47ce-932b-d688f00608fd.png", # Placeholder for real link
        "linkedIn": "https://www.linkedin.com/in/vishrant-dave/"
    },
    {
        "id": 2,
        "name": "Prateesh Awasthi",
        "role": "Co-Founder",
        "bio": "IIT Kanpur alumnus focused on engineering innovative snake-like robotic manipulators.",
        "imageUrl": "https://image2url.com/r2/default/images/1773835644542-5e8fb2fa-639c-4855-b9e5-45706c2e9de0.png",
        "linkedIn": "https://www.linkedin.com/in/prateesh-awasthi/"
    },
    {
        "id": 3,
        "name": "Ayush Ranjan",
        "role": "Co-Founder & CTO",
        "bio": "IIT Kanpur alumnus driving the technical vision and R&D for flexible robotic arm technology.",
        "imageUrl": "https://image2url.com/r2/default/images/1773835917357-8f4965c0-d927-4401-91ca-ef817ecde10f.png",
        "linkedIn": "https://www.linkedin.com/in/ayushranjan-armatrix/"
    }
]

# 4. The Endpoints
@app.get("/members", response_model=List[TeamMember])
def get_members():
    return team_db

@app.post("/members")
def add_member(member: TeamMember):
    team_db.append(member.dict())
    return {"message": "Member added successfully", "data": member}