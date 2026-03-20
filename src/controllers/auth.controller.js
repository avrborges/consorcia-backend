// ✅ Versión inicial MOCK para conectar rápido con tu frontend
// Después lo reemplazamos por DB + JWT o sesión

function login(req, res) {
  const { email } = req.body;

  // Heurística simple por rol (MOCK)
  let role = "owner";
  if (email?.includes("admin")) role = "admin";
  if (email?.includes("council")) role = "council";

  return res.json({
    ok: true,
    token: "mock-token-123", // luego JWT real
    user: {
      id: "mock-user-1",
      email: email || "demo@consorcia.com",
      role,
    },
  });
}

function me(req, res) {
  // Simula un usuario autenticado
  return res.json({
    ok: true,
    user: {
      id: "mock-user-1",
      email: "demo@consorcia.com",
      role: "owner",
    },
  });
}

module.exports = { login, me };