# AGENTS.md — `judo-ui-react/src/main/java/hu/blackbelt/judo/ui/generator/react/mask`

Mask tree used by the React generator to describe which attributes and nested relations a page or table needs.

| File | Purpose |
| --- | --- |
| `MaskEntry.java` | Tree of mask attributes: `addPrimitives(String...)`, `addRelations(MaskEntry...)`, `serialize()` renders `relationName{primitives,relations}` with primitives sorted. Varargs add through `Set.of`, so a duplicate argument makes `Set.of` throw. `serialize` sorts relations by `getRelationName`, so an unnamed relation fails when sorted with another relation. |
