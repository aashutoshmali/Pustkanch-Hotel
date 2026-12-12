import { ViewTransition } from "react";

// A template remounts on every route change, so each page gets its own exit and entrance.
// The motion itself is in globals.css (.page-in / .page-out). The wrapper keeps it one snapshot per page.
export default function Template({ children }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
