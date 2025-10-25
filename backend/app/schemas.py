from pydantic import BaseModel, Field

class Device(BaseModel):
    id: int = Field(..., example=1)
    name: str = Field(..., example="Router1")
    ip_address: str = Field(..., example="192.168.1.1")
    status: str = Field(..., example="Up")