import dynamic from "next/dynamic";

const ContractUpload = dynamic(
  () =>
    import("@/components/dashboard/ContractUpload").then((m) => m.ContractUpload),
  { ssr: false }
);

export default function ContractsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-brand-text">
          Contracts
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-brand-muted">
          Upload PDF agreements or keep working from pasted text in the scope checker.
        </p>
      </div>
      <ContractUpload />
    </div>
  );
}
