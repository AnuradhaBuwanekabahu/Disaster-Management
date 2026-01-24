const express = require("express");
const cors = require("cors");
const weatherRoutes = require("./routes/weather");

const app = express();
app.use(cors());
app.use(express.json());


app.use("/api/weather", weatherRoutes);

const PORT = 5009;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
