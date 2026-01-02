import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const categoryId = searchParams.get("categoryId") || "1"; // Default: 1 (Baru)

  // URL Target GoodPonsel
  const externalApiUrl = `https://www.goodponsel.com/pricelist/phone/${categoryId}/?branch=0&finance=9`;

  try {
    const res = await fetch(externalApiUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
      // Cache data selama 1 jam (3600 detik) untuk performa
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      throw new Error(`External API Error: ${res.status}`);
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("API Proxy Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
