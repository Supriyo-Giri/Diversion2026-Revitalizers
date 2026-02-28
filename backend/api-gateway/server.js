import app from "./src/app.js"
import { ENV } from "./src/utlis/env.js"
import logger from "./src/utlis/logger.js"

app.listen(ENV.PORT,()=>{
    logger.info(`Server started on port: ${ENV.PORT}`);
})