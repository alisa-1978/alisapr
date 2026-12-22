import { Fragment } from "react";

/** Shows "A & B" as "A | B"; screen readers still hear "and". */
export function PipeLabel({ text, barClass = "opacity-60" }: { text: string; barClass?: string }) {
  return text.split(" & ").map((part, i) => (
    <Fragment key={part}>
      {i > 0 && <><span aria-hidden="true" className={barClass}> | </span><span className="sr-only"> and </span></>}
      {part}
    </Fragment>
  ));
}
