from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from .schemas import Device
from .crud import get_mock_devices

router = APIRouter(prefix="/api", tags=["devices"])

@router.get("/devices", response_model=List[Device])
async def get_devices(status: Optional[str] = Query(None, description="Filter by device status")):
    """
    Fetch the list of devices.
    Optionally filter by status (Up/Down).
    """
    try:
        devices = get_mock_devices()
        if status:
            devices = [d for d in devices if d.status.lower() == status.lower()]
        return devices
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching devices: {str(e)}")