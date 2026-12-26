import { workStates, type WorkState } from "../work-frontmatter";

// The dot's shape differs by state as well as its color, so the state does not rest on color alone.
export default function WorkStateMark({ state }: { state: WorkState }) {
  return <span className={`work-state work-state-${state}`}>{workStates[state]}</span>;
}
