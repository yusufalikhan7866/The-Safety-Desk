"use client";

interface Props {
  industry: string;
  severity: string;
  onIndustry: (v: string) => void;
  onSeverity: (v: string) => void;
}

export default function IncidentFilters({
  industry,
  severity,
  onIndustry,
  onSeverity,
}: Props) {
  return (
    <div className="flex flex-wrap gap-4">

      <select
        value={industry}
        onChange={(e) => onIndustry(e.target.value)}
        className="border rounded-lg px-4 py-3"
      >
        <option value="">All Industries</option>
        <option>Construction</option>
        <option>Manufacturing</option>
        <option>Oil & Gas</option>
        <option>Warehouse</option>
        <option>Mining</option>
      </select>

      <select
        value={severity}
        onChange={(e) => onSeverity(e.target.value)}
        className="border rounded-lg px-4 py-3"
      >
        <option value="">All Severities</option>
        <option>Near Miss</option>
        <option>First Aid</option>
        <option>Medical Treatment Injury (MTI)</option>
        <option>Lost Time Injury (LTI)</option>
        <option>Fatality</option>
      </select>

    </div>
  );
}