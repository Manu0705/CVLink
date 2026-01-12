import "dotenv/config";
import app from "./app.js";

/* -------------------- Environment -------------------- */
const PORT = process.env.PORT || 3000;

/* -------------------- Start Server -------------------- */
app.listen(PORT, () => {
  console.log(`🚀 CVLink Server running on http://localhost:${PORT}`);
});
