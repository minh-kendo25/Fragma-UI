import { useRef, useState } from "react"
import type { Language } from "./siteText"

const labels = {
  en: [
    "Personalize",
    "Name",
    "Role",
    "Email",
    "Photo",
    "Reset",
    "Use a JPG, PNG or WebP under 5 MB.",
    "React export includes your photo. Attach it separately for AI.",
  ],
  vi: [
    "Tùy chỉnh hồ sơ",
    "Tên",
    "Vai trò",
    "Email",
    "Ảnh",
    "Đặt lại",
    "Chọn JPG, PNG hoặc WebP dưới 5 MB.",
    "Mã React có kèm ảnh. Khi dùng AI, hãy đính kèm ảnh riêng.",
  ],
  ja: [
    "プロフィール編集",
    "名前",
    "職種",
    "メール",
    "写真",
    "リセット",
    "5 MB 未満の JPG・PNG・WebP を選択。",
    "写真は React に埋め込まれます。AI には別途添付してください。",
  ],
  ko: [
    "프로필 편집",
    "이름",
    "직무",
    "이메일",
    "사진",
    "초기화",
    "5 MB 미만 JPG, PNG, WebP만 가능",
    "React 코드에 사진이 포함됩니다. AI에는 별도로 첨부하세요.",
  ],
  "zh-Hans": [
    "编辑个人资料",
    "姓名",
    "职业",
    "邮箱",
    "照片",
    "重置",
    "请选择小于 5 MB 的 JPG、PNG 或 WebP。",
    "React 代码包含照片。请单独向 AI 上传照片。",
  ],
  "zh-Hant": [
    "編輯個人資料",
    "姓名",
    "職業",
    "信箱",
    "照片",
    "重設",
    "請選擇小於 5 MB 的 JPG、PNG 或 WebP。",
    "React 程式碼包含照片。請另外向 AI 上傳照片。",
  ],
}
type Values = Record<string, string>
export function ProfileEditor({
  fields,
  lang,
  value,
  change,
}: {
  fields: string
  lang: Language
  value: Values
  change: React.Dispatch<React.SetStateAction<Values>>
}) {
  const t = labels[lang]
  const [error, fail] = useState(false)
  const request = useRef(0)
  function update(key: string, v: string) {
    change((old) => {
      const updated = { ...old, [key]: v }
      if (!v) delete updated[key]
      return updated
    })
  }
  async function portrait(file: File) {
    const id = ++request.current
    fail(false)
    try {
      if (file.size >= 5000000 || !["image/jpeg", "image/png", "image/webp"].includes(file.type))
        throw Error()
      const bitmap = await createImageBitmap(file)
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = 320
      const side = Math.min(bitmap.width, bitmap.height)
      canvas
        .getContext("2d")!
        .drawImage(
          bitmap,
          (bitmap.width - side) / 2,
          (bitmap.height - side) / 2,
          side,
          side,
          0,
          0,
          320,
          320,
        )
      bitmap.close()
      if (id === request.current) update("photo", canvas.toDataURL("image/webp", 0.84))
    } catch {
      if (id === request.current) fail(true)
    }
  }
  return (
    <details style={{ margin: "0 0 10px", fontSize: 14 }}>
      <summary style={{ cursor: "pointer" }}>{t[0]}</summary>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          paddingBlock: 8,
          alignItems: "center",
        }}
      >
        {["name", "role", "email", "photo"].map(
          (k, i) =>
            fields.includes(k) && (
              <label key={k} style={{ display: "grid", gap: 4, maxWidth: "100%" }}>
                {t[i + 1]}
                {k === "photo" ? (
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    style={{ maxWidth: 220 }}
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) void portrait(file)
                      e.target.value = ""
                    }}
                  />
                ) : (
                  <input
                    type={k === "email" ? "email" : "text"}
                    maxLength={[12, 20, 35][i]}
                    placeholder={["Mika Ito", "Visual designer", "hello@example.com"][i]}
                    value={value[k] ?? ""}
                    onChange={(e) => update(k, e.target.value)}
                    style={{
                      width: "12em",
                      border: "1px solid #888",
                      borderRadius: 8,
                      padding: 6,
                      color: "inherit",
                      background: "transparent",
                    }}
                  />
                )}
              </label>
            ),
        )}
        <button
          type="button"
          onClick={() => {
            request.current++
            fail(false)
            change({})
          }}
        >
          {t[5]}
        </button>
      </div>
      {error ? <span role="alert">{t[6]}</span> : value.photo ? <small>{t[7]}</small> : null}
    </details>
  )
}
