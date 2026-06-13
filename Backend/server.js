const ENV = require("./src/lib/env");
const app = require("./src/app");
const connectdb = require("./src/config/db");

//call db file
connectdb();

const PORT = ENV.PORT || 3030;

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
