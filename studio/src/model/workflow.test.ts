import { describe, expect, it } from "vitest";
import { validateWorkflow, type WorkflowDocument } from "./workflow";

const valid: WorkflowDocument = {
  schemaVersion: 1, id: "sample", name: "Sample",
  nodes: [
    { id: "start", type: "trigger", position: { x: 0, y: 0 } },
    { id: "save", type: "data", position: { x: 100, y: 0 } },
    { id: "end", type: "end", position: { x: 200, y: 0 } }
  ],
  edges: [{ id: "a", source: "start", target: "save" }, { id: "b", source: "save", target: "end" }]
};

describe("validateWorkflow", () => {
  it("accepts a connected trigger-to-end graph", () => {
    expect(validateWorkflow(valid).filter(x => x.severity === "error")).toEqual([]);
  });
  it("reports dangling edge endpoints", () => {
    const result = validateWorkflow({ ...valid, edges: [{ id: "x", source: "start", target: "missing" }] });
    expect(result.some(x => x.code === "missing-target")).toBe(true);
    expect(result.some(x => x.code === "unreachable-end")).toBe(true);
  });
  it("reports duplicate identifiers", () => {
    const result = validateWorkflow({ ...valid, nodes: [...valid.nodes, valid.nodes[0]], edges: [...valid.edges, valid.edges[0]] });
    expect(result.some(x => x.code === "duplicate-node")).toBe(true);
    expect(result.some(x => x.code === "duplicate-edge")).toBe(true);
  });
  it("rejects unbounded cycles", () => {
    const result = validateWorkflow({ ...valid, edges: [...valid.edges, { id: "c", source: "end", target: "save" }] });
    expect(result.some(x => x.code === "cycle-detected")).toBe(true);
  });
  it("requires a trigger and an end node", () => {
    const result = validateWorkflow({ ...valid, nodes: [{ id: "only", type: "action", position: { x: 0, y: 0 } }], edges: [] });
    expect(result.some(x => x.code === "missing-trigger")).toBe(true);
    expect(result.some(x => x.code === "missing-end")).toBe(true);
  });
});
