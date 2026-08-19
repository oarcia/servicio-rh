// Servicio de ejemplo para la demo CNCF
const http = require("http");

const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.url === "/healthz") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ service: "servicio-rh", message: "Hola CNCF México" }));
});

// Solo escucha cuando se ejecuta directamente (evita el doble listen en los tests)
if (require.main === module) {
  server.listen(PORT, () => console.log(`Escuchando en :${PORT}`));
}

module.exports = server;
