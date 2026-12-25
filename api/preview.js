import { createDecipheriv, scrypt } from "node:crypto"
import { promisify } from "node:util"
import { gunzipSync } from "node:zlib"
import { payload } from "../server/sealed.js"

const derive = promisify(scrypt)
const attempts = new Map()
let busy = 0

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store")
  res.setHeader("X-Robots-Tag", "noindex, nofollow")
  res.setHeader("X-Content-Type-Options", "nosniff")
  function fail(status) {
    res.statusCode = status
    res.end()
  }
  if (req.method !== "POST" || !/^application\/json\b/i.test(req.headers["content-type"] || ""))
    return fail(404)
  if (req.headers["sec-fetch-site"] && req.headers["sec-fetch-site"] !== "same-origin")
    return fail(403)
  const secret = process.env.FRAGMA_PREVIEW_KEY
  if (!/^[a-f0-9]{64}$/.test(secret || "")) return fail(503)
  let pin
  try {
    const body = req.body
    pin = (typeof body === "string" ? JSON.parse(body) : body)?.pin
  } catch {
    return fail(400)
  }
  if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) return fail(400)
  // Per-instance guard. Limit concurrent memory use as well as repeat guesses.
  const ip = req.headers["x-vercel-forwarded-for"] || req.socket.remoteAddress
  const now = Date.now()
  for (const [id, entry] of attempts) if (entry.until <= now) attempts.delete(id)
  const entry = attempts.get(ip) || { count: 0, until: now + 60000 }
  if (entry.count >= 5 || busy >= 2 || attempts.size >= 2048) return fail(429)
  entry.count++
  attempts.set(ip, entry)
  busy++
  try {
    const data = Buffer.from(payload, "base64")
    const key = await derive(secret + pin, data.subarray(0, 16), 32)
    const cipher = createDecipheriv("aes-256-gcm", key, data.subarray(16, 28))
    cipher.setAuthTag(data.subarray(28, 44))
    const html = gunzipSync(Buffer.concat([cipher.update(data.subarray(44)), cipher.final()]))
    attempts.delete(ip)
    res.setHeader("Content-Type", "application/octet-stream")
    res.end(html)
  } catch {
    fail(403)
  } finally {
    busy--
  }
}
