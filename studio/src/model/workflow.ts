export type WorkflowNode = { id: string; type: string; position: { x: number; y: number } };
export type WorkflowEdge = { id: string; source: string; target: string };
export type WorkflowDocument = { schemaVersion: number; id: string; name: string; nodes: WorkflowNode[]; edges: WorkflowEdge[] };
export type WorkflowDiagnostic = { code: string; message: string; entityId?: string; severity: "error" | "warning" };

/** Static graph checks. This never executes workflow nodes or their configuration. */
export function validateWorkflow(workflow: WorkflowDocument): WorkflowDiagnostic[] {
  const diagnostics: WorkflowDiagnostic[] = [];
  if (workflow.schemaVersion !== 1) diagnostics.push({ code: "unsupported-schema", message: "Only workflow schema version 1 is supported.", severity: "error" });
  if (!workflow.id.trim() || !workflow.name.trim()) diagnostics.push({ code: "missing-identity", message: "Workflow id and name are required.", severity: "error" });

  const nodes = new Map<string, WorkflowNode>();
  for (const node of workflow.nodes ?? []) {
    if (nodes.has(node.id)) diagnostics.push({ code: "duplicate-node", message: `Node id "${node.id}" is duplicated.`, entityId: node.id, severity: "error" });
    else nodes.set(node.id, node);
  }
  const edgeIds = new Set<string>();
  const adjacency = new Map<string, string[]>();
  const incoming = new Map<string, number>();
  for (const node of nodes.values()) adjacency.set(node.id, []);
  for (const edge of workflow.edges ?? []) {
    if (edgeIds.has(edge.id)) diagnostics.push({ code: "duplicate-edge", message: `Edge id "${edge.id}" is duplicated.`, entityId: edge.id, severity: "error" });
    edgeIds.add(edge.id);
    if (!nodes.has(edge.source)) diagnostics.push({ code: "missing-source", message: `Edge "${edge.id}" references missing source "${edge.source}".`, entityId: edge.id, severity: "error" });
    if (!nodes.has(edge.target)) diagnostics.push({ code: "missing-target", message: `Edge "${edge.id}" references missing target "${edge.target}".`, entityId: edge.id, severity: "error" });
    if (nodes.has(edge.source) && nodes.has(edge.target)) {
      adjacency.get(edge.source)!.push(edge.target);
      incoming.set(edge.target, (incoming.get(edge.target) ?? 0) + 1);
    }
  }

  const triggers = [...nodes.values()].filter(node => node.type === "trigger");
  const ends = [...nodes.values()].filter(node => node.type === "end");
  if (triggers.length === 0) diagnostics.push({ code: "missing-trigger", message: "Workflow must contain at least one trigger node.", severity: "error" });
  if (ends.length === 0) diagnostics.push({ code: "missing-end", message: "Workflow must contain at least one end node.", severity: "error" });
  for (const node of nodes.values()) {
    if (node.type !== "trigger" && (incoming.get(node.id) ?? 0) === 0) diagnostics.push({ code: "orphan-node", message: `Node "${node.id}" has no incoming edge.`, entityId: node.id, severity: "warning" });
  }

  const visited = new Set<string>();
  const active = new Set<string>();
  const cyclic = new Set<string>();
  const visit = (id: string) => {
    if (active.has(id)) { cyclic.add(id); return; }
    if (visited.has(id)) return;
    visited.add(id); active.add(id);
    for (const next of adjacency.get(id) ?? []) visit(next);
    active.delete(id);
  };
  for (const id of nodes.keys()) visit(id);
  for (const id of cyclic) diagnostics.push({ code: "cycle-detected", message: `Cycle detected near node "${id}". Add an explicit bounded loop contract before execution.`, entityId: id, severity: "error" });

  const reachable = new Set<string>();
  const queue = triggers.map(node => node.id);
  while (queue.length) {
    const id = queue.shift()!;
    if (reachable.has(id)) continue;
    reachable.add(id);
    for (const next of adjacency.get(id) ?? []) queue.push(next);
  }
  if (ends.length && !ends.some(node => reachable.has(node.id))) diagnostics.push({ code: "unreachable-end", message: "No end node is reachable from any trigger.", severity: "error" });
  return diagnostics;
}
