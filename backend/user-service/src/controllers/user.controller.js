import logger from "../utils/logger.js"

export const getStatusController = async(req,res) => {
    logger.info("get status controller was hit")
    try {
        // const email = req.user.email;

        // logger.info(`${email}`)
        return res.status(200).json({
            success: true,
            message: "Service is connected and running"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error in user-service controller"
        })
    }
}