import "dotenv/config"
import { app } from "./src/app.js";

const PORT = process.env.PORT;

function startServer() {
    app.listen(PORT, () => {
        console.log(`Application is running on port number ${PORT}`);
    })
}

startServer();