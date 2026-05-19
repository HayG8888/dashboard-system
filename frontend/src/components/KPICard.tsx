export default function KPICard({ title, value }: any) {
  return (
    <div style={{ padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
      <div>{title}</div>
      <div style={{ fontSize: 24, fontWeight: 'bold' }}>{value}%</div>
    </div>
  );
}