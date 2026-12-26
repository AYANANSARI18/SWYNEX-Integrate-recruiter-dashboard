const { createApp } = require("./app");

const PORT = process.env.PORT || 3000;
createApp().listen(PORT, "127.0.0.1", () => console.log(`API running at http://localhost:${PORT}`));
