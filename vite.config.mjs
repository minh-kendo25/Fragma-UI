import { defineConfig, loadEnv } from "vite"

export default defineConfig({
  plugins: [
    {
      name: "local-preview-api",
      apply: "serve",
      async configureServer(server) {
        const { default: handler } = await import("./api/preview.js")
        process.env.FRAGMA_PREVIEW_KEY ??=
          loadEnv(server.config.mode, process.cwd(), "FRAGMA_PREVIEW_KEY").FRAGMA_PREVIEW_KEY || ""
        server.middlewares.use("/api/preview", async (req, res) => {
          let raw = ""
          for await (const chunk of req) {
            raw += chunk
            if (raw.length > 128) {
              res.statusCode = 413
              res.end()
              return
            }
          }
          req.body = raw
          await handler(req, res)
        })
      },
    },
  ],
})
