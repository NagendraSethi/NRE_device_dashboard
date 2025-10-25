# 🌐 NRE Device Dashboard – Full Stack Application

This repository contains a *full-stack web application* built with:
- *Frontend:* React (Vite)
- *Backend:* FastAPI (Python)
- *Purpose:* Display and manage mock network devices (Router, Switch, Firewall) and their Up/Down status.

---

## 🧭 Project Overview

| Layer | Stack | Description |
|--------|--------|-------------|
| Frontend | React (Vite) | UI to view device list and filter by status |
| Backend | FastAPI | REST API serving device data |
| Communication | HTTP (proxy /api) | Frontend calls /api/devices → proxied to FastAPI |
| Styling | Bootstrap 5 | Clean, responsive dashboard UI |

---

## ✅ Quick Combined Setup Summary
first clone repo: https://github.com/NagendraSethi/NRE_device_dashboard.git
| Step | Command | Description |
|------|----------|-------------|
| 1 | cd backend && python -m venv myenv | Create venv |
| 2 | myenv\Scripts\activate | Activate venv |
| 3 | pip install -r requirements.txt | Install backend deps |
| 4 | uvicorn app.main:app --reload --host 127.0.0.1 --port 8000 | Run backend |
| 5 | cd ../frontend && npm install | Install frontend deps |
| 6 | npm run dev | Run frontend |
| 7 | Visit [http://localhost:5173](http://localhost:5173) | See full stack app running 🎉 |

---