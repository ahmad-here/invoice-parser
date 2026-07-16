export default function PageHeader({ title , description}: { title: string; description: string }) {
  return (
    <div className="mb-6 flex flex-col justify-center gap-2">
      <h1 className="text-2xl font-bold tracking-tight text-[#111111]">{title}</h1>
        <p className="text-sm text-[#7b7b7b]">{description}</p>
    </div>
  );
}