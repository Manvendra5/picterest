from app.database import Base
from sqlalchemy import Column, Integer, String
from pydantic import BaseModel
from sqlalchemy.sql.sqltypes import TIMESTAMP
from sqlalchemy.sql.expression import text

class Pins(Base):
    __tablename__ = "pins"

    id = Column(Integer, primary_key=True, nullable=False, autoincrement=True)
    image_url = Column(String, primary_key=False)
    description = Column(String, primary_key=False)
    star_count = Column(Integer, primary_key=False)
    user_name = Column(String, primary_key=False)
    created_at = Column(TIMESTAMP(timezone=True), nullable=False, server_default=text('now()'))
