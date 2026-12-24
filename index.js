import "dotenv/config"
import { dbConnect } from "./config/dbConnection.js"
import app from "./app/app.js";

async function main(){
    try {
        await dbConnect();
        const port = process.env.PORT || 8080
        app.listen(port, () => console.log(`server started on PORT : ${port}`))
    } catch (error) {
        console.log("App crashed !!!");
        process.exit(1)
    }
}

main()
