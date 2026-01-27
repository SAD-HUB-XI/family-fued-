"use client"

export async function generateQRCode(text: string): Promise<string> {
  try {
    const QRCode = await import("qrcode")
    const qrCodeDataURL = await QRCode.toDataURL(text, {
      width: 300,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    })
    return qrCodeDataURL
  } catch (error) {
    console.error("[v0] QR Code generation error:", error)
    return ""
  }
}
