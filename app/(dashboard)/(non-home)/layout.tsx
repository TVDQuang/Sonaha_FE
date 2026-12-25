import { ReactNode } from "react";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mb-16 mt-32 max-w-7xl px-4 md:px-8">{children}</div>
  );
}
