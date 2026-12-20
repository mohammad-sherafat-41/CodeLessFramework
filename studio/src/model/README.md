# Workflow model utilities

The graph validator performs static checks only: schema version, node/edge identity,
endpoint references, trigger/end presence, orphan nodes, reachability and cycles.
It never evaluates node configuration or executes a workflow. Cycles are rejected until
the runtime defines a bounded loop node and iteration policy.
