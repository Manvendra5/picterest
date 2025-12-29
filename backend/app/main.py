from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
import psycopg2
from app.models import models
from app.database import engine, get_db
from sqlalchemy.orm import Session
from app.models import schemas

app = FastAPI()

models.Base.metadata.create_all(bind=engine)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Hello World"} 

@app.get("/pins")
def get_all_pins(db: Session = Depends(get_db)):
    pins= db.query(models.Pins).all()

    return pins

@app.post("/pins", response_model=schemas.Pin)
def create_pin(pin: schemas.CreatePin, db: Session = Depends(get_db)):
    new_pin = models.Pins(**pin.dict())
    
    db.add(new_pin)
    db.commit()
    return new_pin

@app.get("/pins/{id}", response_model=schemas.Pin)
def get_pin(id: int, db: Session = Depends(get_db)):
    pin = db.query(models.Pins).filter(models.Pins.id == id).first()

    if not pin:
        raise HTTPException(status_code=404, detail="Pin not found!")
    return pin

@app.delete("/pins/{id}")
def delete_pin(id: int, db: Session = Depends(get_db)):

    delete_query = db.query(models.Pins).filter(models.Pins.id == id)
    pin = delete_query.first()
    if not pin:
        raise HTTPException(status_code=404, detail="Pin not found")
    delete_query.delete()
    db.commit()
    
    return {"message": 'post deleted'}

@app.put("/pins/{id}", response_model=schemas.Pin)
def update_pin(id: int, pin: schemas.CreatePin, db: Session = Depends(get_db)):
    update_query = db.query(models.Pins).filter(models.Pins.id == id)
    pin_content = update_query.first()
    if not pin_content:
        raise HTTPException(status_code=404, detail="pin not found")

    update_query.update(pin.dict())
    db.commit()

    return pin_content