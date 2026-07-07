export default function PageHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
       <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
       <p className="text-gray-500 text-sm">{subtitle}</p>
    </div>
  );
}