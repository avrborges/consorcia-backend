const router = require("express").Router();
const { login, me } = require("../controllers/auth.controller");

// Mock login (por ahora)
router.post("/login", login);

// Mock perfil actual (por ahora)
router.get("/me", me);

module.exports = router;