import connectDB from "./src/config/database";
import app from "./app";
const PORT = process.env.PORT || 3000;
console.log("PORT", PORT);
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
    console.log("Server started successfully");
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
};

startServer();
