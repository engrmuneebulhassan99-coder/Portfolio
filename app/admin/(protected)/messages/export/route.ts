import { auth } from "@/auth";
import { getMessages } from "@/lib/queries";

export const dynamic = "force-dynamic";

function csvCell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export async function GET() {
  const session = await auth();
  if (!session?.user) return new Response("Unauthorized", { status: 401 });

  const messages = await getMessages();
  const header = ["id", "date", "name", "email", "phone", "subject", "message", "read"];
  const lines = [
    header.join(","),
    ...messages.map((m) =>
      [
        String(m.id),
        new Date(m.createdAt).toISOString(),
        m.name,
        m.email,
        m.phone,
        m.subject,
        m.message,
        m.isRead ? "yes" : "no",
      ].map(csvCell).join(","),
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="contact-messages.csv"',
    },
  });
}
