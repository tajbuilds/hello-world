import { createServer } from "node:http";

const port = Number(process.env.PORT || 3000);

const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hello World</title>
    <style>
      :root {
        color-scheme: light;
        font-family: Georgia, "Times New Roman", serif;
        background: linear-gradient(135deg, #f7f1e3 0%, #dff9fb 100%);
        color: #1f2933;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 24px;
      }

      main {
        width: min(640px, 100%);
        background: rgba(255, 255, 255, 0.88);
        border: 1px solid rgba(31, 41, 51, 0.12);
        border-radius: 24px;
        padding: 48px 32px;
        text-align: center;
        box-shadow: 0 24px 60px rgba(31, 41, 51, 0.12);
      }

      h1 {
        margin: 0 0 16px;
        font-size: clamp(2.5rem, 8vw, 4.5rem);
        letter-spacing: -0.04em;
      }

      p {
        margin: 0;
        font-size: 1.125rem;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Hello World</h1>
      <p>This page is running from a tiny TypeScript app.</p>
    </main>
  </body>
</html>`;

const server = createServer((request, response) => {
  if (request.url !== "/") {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not Found");
    return;
  }

  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(html);
});

server.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
