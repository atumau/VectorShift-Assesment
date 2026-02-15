from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/pipelines/parse")
async def parse_pipeline(request: Request):
    data = await request.json()
    nodes = data.get("nodes", [])
    edges = data.get("edges", [])

    # count
    num_nodes = len(nodes)
    num_edges = len(edges)

    # DAG check
    graph = {n["id"]: [] for n in nodes}
    for e in edges:
        graph[e["source"]].append(e["target"])

    visited = set()
    stack = set()

    def dfs(v):
        visited.add(v)
        stack.add(v)
        for nei in graph[v]:
            if nei not in visited:
                if not dfs(nei):
                    return False
            elif nei in stack:
                return False
        stack.remove(v)
        return True

    is_dag = all(dfs(v) for v in graph if v not in visited)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }
