🚀 Node.js Cluster with Nginx Reverse Proxy & Load Balancing

This project uses Nginx as a reverse proxy and load balancer to distribute requests across multiple Node.js application instances.

📌 Overview

We run three Node.js servers on different ports:
	•	127.0.0.1:3001
	•	127.0.0.1:3002
	•	127.0.0.1:3003

Nginx listens on port 8080 and forwards incoming traffic to these Node.js servers using the least connected load-balancing strategy.

⸻

🧩 Nginx Configuration

Below is the exact nginx.conf used in the project:
worker_processes 1;

events{
    worker_connections 1024;
}

http {
    include mime.types;

    upstream nodejs_cluster {
        least_conn;
        server 127.0.0.1:3001;
        server 127.0.0.1:3002;
        server 127.0.0.1:3003;
    }

    server {
        listen 8080;
        server_name localhost;

        location / {
            proxy_pass http://nodejs_cluster;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
        }
    }
}
🛠 How It Works

🔹 Nginx
	•	Acts as a reverse proxy
	•	Distributes requests using least_conn method
	•	Passes correct headers (Host, real client IP)
	•	Exposes a single entry point: http://localhost:8080

🔹 Node.js
	•	Multiple server instances handle requests
	•	Helps in load distribution and zero-downtime scaling
