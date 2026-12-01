
import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function POST(request) {
  try {
    const { message, sessionId } = await request.json();

    if (!message?.trim()) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.N8N_CHAT_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json(
        { error: "Chatbot webhook is not configured" },
        { status: 500 }
      );
    }

    // Send relevant store product information to n8n
    const storeProducts = products.map((product) => ({
      id: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      category: product.category,
      price: product.price,
      stock: product.stock,
      description: product.description,
    }));

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        sessionId: sessionId || "guest",
        products: storeProducts,
      }),
      cache: "no-store",
    });

    if (!n8nResponse.ok) {
      throw new Error(`n8n returned status ${n8nResponse.status}`);
    }

    const data = await n8nResponse.json();

    return NextResponse.json({
      reply: data.reply || "Sorry, I couldn't generate a response.",
    });

  } catch (error) {
    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Unable to contact the shopping assistant." },
      { status: 500 }
    );
  }
}
