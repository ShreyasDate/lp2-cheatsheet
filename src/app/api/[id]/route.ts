import assignments from "@/data/assignments";

export async function GET(
  _request: Request,
  context: RouteContext<"/api/[id]">,
) {
  const { id } = await context.params;
  const assignmentId = Number(id);
  const assignment = assignments.find((item) => item.id === assignmentId);

  return new Response(assignment?.code ?? "Assignment not found", {
    status: assignment ? 200 : 404,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
