const http = require("http");
const server = require("./index");

afterAll(() => server.close());

test("healthz responde ok", (done) => {
  server.listen(0, () => {
    const { port } = server.address();
    http.get(`http://localhost:${port}/healthz`, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => {
        expect(JSON.parse(body).status).toBe("ok");
        done();
      });
    });
  });
});
