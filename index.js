const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/users");
const communityRoutes = require("./routes/communities");

app.use("/users", userRoutes);
app.use("/communities", communityRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Server is running successfully" });
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

if (process.env.NODE_ENV !== "test") {
    app.listen(4000, () => {
        console.log("Server running on port 4000");
    });
}

module.exports = app;
