from pydantic import BaseModel
from datetime import datetime

class PinsBase(BaseModel):
    image_url: str
    description: str
    star_count: int
    user_name: str

class CreatePin(PinsBase):
    pass        

class Pin(PinsBase):
    id: int 
    created_at: datetime

    class Config:
        orm_mode=True