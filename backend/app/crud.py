from typing import List
from .schemas import Device

def get_mock_devices() -> List[Device]:
    """Simulated data source."""
    return [
        Device(id=1, name="Router1", ip_address="192.168.1.1", status="Up"),
        Device(id=2, name="Switch1", ip_address="192.168.1.2", status="Down"),
        Device(id=3, name="Firewall1", ip_address="192.168.1.3", status="Up"),
        Device(id=4, name="LoadBalancer1", ip_address="192.168.1.4", status="Down"),
    ]