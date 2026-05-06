import assignments from "@/data/assignments";

export function GET() {
  const body = [
    "Available Assignments:",
    ...assignments.map(
      (assignment) =>
        `${assignment.id} - ${assignment.name} (${assignment.subject})`,
    ),
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
