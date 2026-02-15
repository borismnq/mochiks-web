export const prerender = false;

export async function POST({ request }: { request: Request }) {
  try {
    const formData = await request.formData();
    const nombre = String(formData.get("nombre") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const mensaje = String(formData.get("mensaje") ?? "").trim();

    if (!nombre || !email || !mensaje) {
      return new Response(JSON.stringify({ message: "Completa todos los campos." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const webhookUrl = import.meta.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, mensaje }),
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return new Response(JSON.stringify({ message: "No se pudo procesar el formulario." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
