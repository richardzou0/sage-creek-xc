// Green, gold and a third band that matches the next section
export function Stripe({ last = "#FFFFFF" }: { last?: string }) {
  return (
    <div aria-hidden="true" className="flex flex-col">
      <span className="block h-1.5 bg-green" />
      <span className="block h-1.5 bg-gold" />
      <span className="block h-1.5" style={{ background: last }} />
    </div>
  );
}
