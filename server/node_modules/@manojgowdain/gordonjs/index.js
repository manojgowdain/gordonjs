import http from "node:http";

export function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}

export function createApp() {
  const routes = [];
  const middlewares = [];
  const app = {};

  const addRoute = (method, path, handler) => {
    routes.push({ method, path, handler });
    return app;
  };

  app.get = (path, handler) => addRoute("GET", path, handler);
  app.post = (path, handler) => addRoute("POST", path, handler);
  app.put = (path, handler) => addRoute("PUT", path, handler);
  app.delete = (path, handler) => addRoute("DELETE", path, handler);
  app.use = (middleware) => {
    if (typeof middleware !== "function") {
      throw new TypeError("middleware must be a function");
    }
    middlewares.push(middleware);
    return app;
  };
  app.listen = (port, callback = () => {}) => {
    const server = http.createServer((request, response) => {
      const handleRequest = () => {
        let input = "";

        request.on("data", (chunk) => {
          input += String(chunk);
        });

        request.on("end", () => {
          if (input.length > 0) {
            try {
              request.body = JSON.parse(input);
            } catch {
              sendJson(response, 400, { message: "Invalid JSON body" });
              return;
            }
          } else {
            request.body = {};
          }

          const path = (request.url ?? "/").split("?")[0] ?? "/";
          const route = routes.find(
            (item) => item.method === request.method && item.path === path
          );

          if (!route) {
            sendJson(response, 404, { message: "Not found" });
            return;
          }

          route.handler(request, response);
        });
      };

      const runMiddleware = (index) => {
        if (index >= middlewares.length) {
          handleRequest();
          return;
        }

        let nextCalled = false;
        middlewares[index](request, response, () => {
          if (nextCalled) {
            return;
          }
          nextCalled = true;
          runMiddleware(index + 1);
        });
      };

      runMiddleware(0);
    });

    return server.listen(port, callback);
  };

  return app;
}
