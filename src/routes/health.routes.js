const router = require("express").Router();

router.get("/", (req, res) => {
  res.json({
    ok: true,
    status: "UP",
    service: "consorcia-api",
  });
});

module.exports = router;
``