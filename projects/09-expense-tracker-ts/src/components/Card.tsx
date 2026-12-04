import type { ReactNode } from "react";

// Typing children: anything React can show
interface CardProps {
  title?: string;
  id?: string;
  children: ReactNode;
}

export default function Card({ title, id, children }: CardProps) {
  return (
    <section id={id} className="rounded-2xl bg-white p-6 shadow-sm">
      {title && <h2 className="mb-3 text-xl font-semibold">{title}</h2>}
      {children}
    </section>
  );
}
