import { Fragment } from "react";

/** Impede que "e-commerce" quebre no hífen em telas estreitas. */
export function NoBreakText({ children }: { children: string }) {
  return children.split(/(e-commerce)/i).map((part, index) =>
    index % 2 ? (
      <span key={index} style={{ whiteSpace: "nowrap" }}>
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
