
export default function SectionLabel({ children }: { children: string }) {
  return <p className="text-sm font-semibold tracking-wide text-brand">[{children}]</p>;
}
