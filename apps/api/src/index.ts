import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

app.get("/", (req, res) => {
    res.json({
        message: "Hello, World!",
        status: "API is running smoothly."
    });
});

app.listen(3000, () => {
    console.log("API server is running on http://localhost:3000");
});