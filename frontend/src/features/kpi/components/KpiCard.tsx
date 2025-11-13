type Props = {
  label: string;
  value?: number | string;
  loading?: boolean;
  error?: string;
};

export default function KpiCard({ label, value, loading, error }: Props) {
  return (
    <div style={{
      border: "1px solid #eee",
      borderRadius: 8,
      padding: 16,
      minWidth: 200
    }}>
      <h4 style={{ margin: 0 }}>{label}</h4>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "crimson" }}>{error}</p>
      ) : (
        <p style={{ fontSize: 24, fontWeight: 600 }}>{value ?? "—"}</p>
      )}
    </div>
  );
}
