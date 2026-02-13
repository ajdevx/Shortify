# 🚀 Shortify – Full Stack URL Shortener                                                                           

A simple and efficient **URL Shortener** built with a modern full-stack setup.  
Shortify allows users to generate short links and manage them through a clean interface.

🌐 **Live Frontend:** https://ajdevx.github.io/Shortify/  
📦 **Repository:** https://github.com/ajdevx/Shortify  

---

## ✨ Features

- 🔗 Generate short URLs  
- ⚡ Fast redirection  
- 📋 Easy copy-to-clipboard  
- 🖥 Clean and responsive UI  
- 🌍 Frontend deployed via GitHub Pages  
- 🚀 Backend deployed using Render  

---

## 🛠 Tech Stack

### Frontend
- HTML  
- CSS  
- JavaScript  

### Backend
- Node.js  
- Express.js  
- MongoDB  

---

## 📂 Project Structure                 
Shortify/                                                                                                              
│                                                                                                                                                                  
├── index.html # Contains HTML, CSS and JS in one file                                                                                                
│                                                                                                                                                 
├── server/                                                                                                                                
│ ├── package.json                                                                                                                              
│ └── src/                                                                                                                                                          
│ └── index.js # Main backend entry point                                                                                                                      
│                                                                                                                                                                 
└── README.md    
---

## 🖥 Running the Project Locally

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/ajdevx/Shortify.git
cd Shortify
🚀 Run Backend Server (IMPORTANT)
Your backend entry file is located at:

server/src/index.js
Step-by-Step
cd server
npm install
node src/index.js
⚙️ Configure Environment Variables
Inside the server folder, create a file named .env:

PORT=5000
MONGODB_URI=your_mongodb_connection_string
Make sure dotenv is installed: npm install dotenv

⚠️ Important: Update Short URL for Local Development

When running the backend locally, you must update the short URL generation logic inside:
server/src/controllers/url.controller.js


Make sure it returns your local server URL instead of the deployed production URL.
Example

If your local backend is running on port 4000,
update the returned short URL like this:

const shortUrl = `http://localhost:4000/${shortId}`;

Instead of something like:
https://your-production-domain.com/${shortId}


🌐 Running Frontend Locally
Since the frontend is inside a single index.html file:

You can simply open:

index.html
OR use VS Code Live Server.

⚠️ Important for Local Development
If running locally, update the API endpoint inside index.html
to match your local backend server.

For example:

fetch("http://localhost:5000/api/shorten")
