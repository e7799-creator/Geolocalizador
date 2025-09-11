import jwt from "jsonwebtoken";

export default function authMiddleware(req, res, next) {
  // Leer el header "Authorization"
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: "Token requerido" });
  }

  // El formato esperado es: "Bearer token_aqui"
  const token = authHeader.split(" ")[1];

  try {
    // Verificar token con la clave secreta de .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos la info del usuario en la request
    req.user = decoded;

    // Pasar al siguiente middleware o controlador
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token inválido o expirado" });
  }
}
