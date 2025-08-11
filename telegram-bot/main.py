import os
from fastapi import FastAPI, Depends, Query, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from typing import List, Optional
from pydantic import BaseModel

# Database sozlamalari
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class Material(Base):
    __tablename__ = "materials"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    desc = Column(String, nullable=True)
    file_name = Column(String, nullable=True)
    type = Column(String)
    file_id = Column(String, nullable=True)

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class BackendMaterial(BaseModel):
    name: str
    desc: Optional[str]
    file_url: Optional[str]
    file_name: Optional[str]
    type: str
    file_id: Optional[str]

    class Config:
        orm_mode = True

@app.get("/api/materials", response_model=List[BackendMaterial])
def get_materials(type: Optional[str] = Query(None), db: Session = Depends(get_db)):
    query = db.query(Material)
    if type:
        query = query.filter(Material.type == type.lower())
    materials = query.all()
    base_url = os.getenv('BASE_URL', 'http://localhost:8000')
    return [
        {
            "name": m.name,
            "desc": m.desc,
            "file_url": f"{base_url}/uploads/{m.type}/{m.file_name}" if m.file_name else None,
            "file_name": m.file_name,
            "type": m.type,
            "file_id": m.file_id
        }
        for m in materials
    ]

@app.post("/api/materials")
def add_material(
    name: str = Form(...),
    desc: Optional[str] = Form(None),
    type: str = Form(...),
    file_name: Optional[str] = Form(None),
    file_id: Optional[str] = Form(None),
    file: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    if file:
        dir_path = os.path.join(UPLOAD_DIR, type)
        os.makedirs(dir_path, exist_ok=True)
        file_path = os.path.join(dir_path, file.filename)
        with open(file_path, "wb") as f:
            f.write(file.file.read())
        file_name = file.filename

    material = Material(name=name, desc=desc, file_name=file_name, type=type.lower(), file_id=file_id)
    db.add(material)
    db.commit()
    return {"message": "Material added successfully"}

@app.get("/api/materials/stats")
def get_stats(db: Session = Depends(get_db)):
    return {
        "tests": db.query(Material).filter(Material.type == "test").count(),
        "books": db.query(Material).filter(Material.type == "book").count(),
        "articles": db.query(Material).filter(Material.type == "article").count(),
    }
