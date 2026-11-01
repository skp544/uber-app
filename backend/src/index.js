import app from "./app.js";
import { ENV_CONFIG } from "./config/env-config.js";
import { logger } from "./config/logger.js";

app.listen(ENV_CONFIG.PORT, () => {
  logger.info(`Server is running on http://localhost:${ENV_CONFIG.PORT}`);
});
