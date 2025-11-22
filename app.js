
const http = require("http");
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.write("Hello from CI/CD Pipeline deployed on Kubernetes!");
  res.end();
}).listen(PORT, () => console.log(`Server running on port ${PORT}`));

