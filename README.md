# Twenty CRM Clone (Salesforce Clone)

A custom, lightweight, and fully functional CRM web application clone inspired by **Twenty CRM** and **Salesforce**. Built using **React + Vite** and styled with premium **Vanilla CSS** tokens, it features an interactive dashboard, client contacts manager, organization accounts logger, sales opportunity Kanban pipelines, and todo lists.

## 🚀 Features
* **📊 Metrics Dashboard**: Live summaries (Pipeline Value, Win Rate, Active Deals, Total Leads), visual pipeline stage value progress bars, and recent activity logs.
* **👥 Contacts Manager**: Searchable and filterable contacts registry with modular add/edit/delete profiles.
* **🏢 Companies Directory**: Track companies, domains, employee sizes, and relationship types.
* **💼 Deals Pipeline Kanban**: Beautiful Kanban board displaying opportunity values in columns. Click-to-shift dropdown stage modifiers representing modern pipelines.
* **📋 Task Tracker**: Categorized task list (All, Pending, Completed) with status checklists and due dates.
* **💾 Local Storage Persistence**: Saves your data across sessions.
* **🐳 Docker Deployment Ready**: Multi-stage `Dockerfile` and `docker-compose.yml` configs.

## 🛠️ Tech Stack
* **Frontend**: React.js (JavaScript), Vite (bundler)
* **Styling**: Vanilla CSS (CSS Variables, Glassmorphism, animations, Outfit & Inter typography)
* **Web Server / Proxy**: Nginx (configured inside Docker for SPA routing)
* **Deployment**: Docker, docker-compose

---

## 🏃 Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Dev Server
```bash
npm run dev
```
Open `http://localhost:5173` to see the live app.

### 3. Build Production Bundle
```bash
npm run build
```

---

## 🐳 Docker Deployment

To build and run the application inside a container:

### 1. Deploy using Docker Compose
```bash
docker compose up -d --build
```
This builds the React project and serves it through Nginx inside a container, mapping to `http://localhost:8080`.

### 2. Stop the container
```bash
docker compose down
```

---

## 📁 Git Setup & Upload to GitHub

To upload this workspace to your GitHub repository:

```bash
# 1. Initialize local repository
git init

# 2. Add files and make first commit
git add .
git commit -m "feat: Initial commit of Twenty CRM Salesforce Clone"

# 3. Create a repository on your GitHub profile named "salesforce-crm" (https://github.com/pavansaipakala)
# 4. Link the remote and push
git branch -M main
git remote add origin https://github.com/pavansaipakala/salesforce-crm.git
git push -u origin main
```
