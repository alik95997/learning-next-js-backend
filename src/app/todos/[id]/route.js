import todos from "../../../../todos.json";

export async function GET(_, { params }) {
  const { id } = await params;
  const todo = todos.find((todo) => id === todo.id.toString());
  if (!todo) {
    return Response.json(
      { error: "todo not found" },
      {
        status: 400,
      },
    );
  }
  return Response.json(todo);
  // return new Response(JSON.stringify(todosData), {
  //   headers: {
  //     "Content-Type": "application/json",
  //   },
  //   status:200,
  //   statusText:"ProCoddr"
  // });
}
