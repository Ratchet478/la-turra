import express from 'express';
import {indexRoutes} from "./routes/index.routes.js";
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const PORT = process.env.PORT || 3000;
const app = express();
const viewPath = fileURLToPath(import.meta.resolve('#views'));

app.use(express.static(path.join(process.cwd(), 'public')));
app.set('views', viewPath);
app.set('view engine', 'ejs');


app.use('/', indexRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});