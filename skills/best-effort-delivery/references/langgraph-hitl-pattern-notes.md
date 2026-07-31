# LangGraph HITL Mapping

LangGraph does not define an official "pending queue" abstraction. Parallel nodes can each call `interrupt()`, producing an `__interrupt__` array, and one `Command(resume={id: value})` can resume the batch. At the agent layer, `HumanInTheLoopMiddleware` accepts `Command(resume={"decisions": [...]})`, ordered to match the interrupted tool calls.

Resume is node-level replay: a node starts again, so side effects before `interrupt()` may repeat. Use upserts, place effects after the interrupt, or isolate effects in separate nodes. For this skill, process only the returned HTML JSON delta; never rerun already-landed high-confidence work.

Deep Agents follows the same shape with `interrupt_on`, a checkpointer, and a `decisions` array. The portable concepts are **resume payload** (exported JSON), **idempotent replay** (resume constraint), and **batch resume** (one payload for multiple decisions).
