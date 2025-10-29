const jwt = require("jsonwebtoken");

const authenticateAdmin = (req, res, next) => {
  try {
    const authorization_header = req.headers.authorization;
    if (!authorization_header) {
      return res.status(401).send({ message: "No se proporcionó un token" });
    }
    if (!authorization_header.startsWith("Bearer ")) {
      return res
        .status(401)
        .send({ message: "El token debe tener el formato Bearer" });
    }
    const token = authorization_header.split(" ")[1];

    if (!token) {
      return res.status(401).send({ message: "No se proporcionó un token" });
    }

    jwt.verify(token, "mi_llave_secreta", (err, decoded) => {
      if (err) {
        return res.status(403).send({ message: "Sin autorización" });
      }
      if (decoded.usuario.perfil_id === 1) {
        req.user = decoded.usuario; // Attach user info to the request
        req.isPremium = true; // Admin should also be considered premium for access purposes
        next();
      } else {
        return res.status(403).send({ message: "Sin autorización" });
      }
    });
  } catch (error) {
    return res.status(500).send({ message: "Ocurrio un error" });
  }
};

const authenticateAny = (req, res, next) => {
  try {
    const authorization_header = req.headers.authorization;
    if (!authorization_header) {
      next(); // Allow unauthenticated access for now, to be refined by specific recipe access middleware
      return;
    }
    if (!authorization_header.startsWith("Bearer ")) {
      return res
        .status(401)
        .send({ message: "El token debe tener el formato Bearer" });
    }
    const token = authorization_header.split(" ")[1];

    if (!token) {
      next(); // Allow unauthenticated access for now
      return;
    }

    jwt.verify(token, "mi_llave_secreta", (err, decoded) => {
      if (err) {
        // If there's an error in token verification, treat as unauthenticated
        next();
        return;
      }
      req.user = decoded.usuario; // Attach user info to the request
      req.isPremium = decoded.usuario.perfil_id === 2; // Check if user is premium
      next();
    });
  } catch (error) {
    return res.status(500).send({ message: "Ocurrio un error" });
  }
};

const authenticatePremium = (req, res, next) => {
  try {
    const authorization_header = req.headers.authorization;
    if (!authorization_header) {
      return res.status(401).send({ message: "No se proporcionó un token" });
    }
    if (!authorization_header.startsWith("Bearer ")) {
      return res
        .status(401)
        .send({ message: "El token debe tener el formato Bearer" });
    }
    const token = authorization_header.split(" ")[1];

    if (!token) {
      return res.status(401).send({ message: "No se proporcionó un token" });
    }

    jwt.verify(token, "mi_llave_secreta", (err, decoded) => {
      if (err) {
        return res.status(403).send({ message: "Sin autorización" });
      }
      if (decoded.usuario.perfil_id === 2 || decoded.usuario.perfil_id === 1) { // Admin can also be considered premium
        req.user = decoded.usuario; // Attach user info to the request
        req.isPremium = true; // Set isPremium flag
        next();
      } else {
        return res.status(403).send({ message: "Sin autorización. Requiere membresía premium." });
      }
    });
  } catch (error) {
    return res.status(500).send({ message: "Ocurrio un error" });
  }
};

module.exports = {
  authenticateAdmin,
  authenticateAny,
  authenticatePremium,
};