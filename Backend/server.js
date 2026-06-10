// server start karna and database connect karna


require("dotenv").config()

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = require("./src/app");

const connectToDb = require("./src/config/database");
connectToDb();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
