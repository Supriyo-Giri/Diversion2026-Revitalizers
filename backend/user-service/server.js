import app from "./src/app.js"
import { ENV } from "./src/utils/env.js"
import logger from "./src/utils/logger.js"

app.listen(ENV.PORT,()=>{
    logger.info(`Server started on port: ${ENV.PORT}`);
})