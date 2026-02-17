from pydantic import BaseModel

# Request schema
class RequestSchema(BaseModel):
    field1: str
    field2: int

# Response schema
class ResponseSchema(BaseModel):
    success: bool
    message: str