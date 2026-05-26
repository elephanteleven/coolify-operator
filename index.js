const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use((req, res, next) => {
    switch (req.method) {
        case "GET":
            if (!process.env.COOLIFY_API_TOKEN_READ) {
                res.status(500).json({ error: "Coolify API Token is missing from server configuration." });
                return ;
            }
        case "POST":
            if (!process.env.COOLIFY_API_TOKEN_WRITE) {
                res.status(500).json({ error: "Coolify API Token is missing from server configuration." });
                return ;
            }
            break;
        default:
            break;
    }
    next();
});

app.get("/projects", async (req, res) => {
    try {
        const response = await fetch(`${process.env.COOLIFY_API_URL}/projects`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${process.env.COOLIFY_API_TOKEN_READ}`,
                "Content-Type": "application/json"
            }
        });
        const data = await response.json();
        if (!response.ok)
            return res.status(response.status).json({
                error: "Failed fetching from Coolify Cloud",
                details: data
            });
        return res.status(200).json(data);

    } catch (error) {
        console.error("Error communicating with Coolify Cloud:", error);
        res.status(500).json({ error: "Internal server proxy error" });
        return ;
    }
});

app.post("/projects", async (req, res) => {
    try {
        const response = await fetch(`${process.env.COOLIFY_API_URL}/projects`, {
            method: 'POST',
            headers: {
                "Authorization": `Bearer ${process.env.COOLIFY_API_TOKEN_WRITE}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
              name: 'string',
              description: 'string'
            })
        });

        const data = await response.json();
        if (!response.ok)
            return res.status(response.status).json({
                error: "Failed fetching from Coolify Cloud",
                details: data
            });
        return res.status(200).json(data);

    } catch (error) {
        console.error("Error communicating with Coolify Cloud:", error);
        res.status(500).json({ error: "Internal server proxy error" });
        return;
    }
});

app.listen(PORT, () => console.log(`Backend running internally on port ${PORT}`));
