interface StatBoxProps {
  value: string;
  label: string;
}

export default function StatBox({ value, label }: StatBoxProps) {
  return (
    <div className="rounded-xl border border-naija-border bg-naija-white px-5 py-4">
      <p className="text-2xl font-medium text-naija-gold">{value}</p>
      <p className="mt-1 text-sm text-naija-muted">{label}</p>
    </div>
  );
}
