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

## 📁 Folder Structure