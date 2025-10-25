import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Welcome to the Home Page!");
});
router.get("/bienvenida", (req, res) => {
    let nombre = "maria";
    res.render("bienvenida", {nombre});
});

export {router as indexRoutes};
