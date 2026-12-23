import { createApp } from "./app.js";

const app = createApp();

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Notes API running on port ${PORT}`);
});
