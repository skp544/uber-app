import app from "./app.js";
import { ENV_CONFIG } from "./config/env-config.js";

app.listen(ENV_CONFIG.PORT, () => {
  console.log(`Server is running on http://localhost:${ENV_CONFIG.PORT}`);
});
