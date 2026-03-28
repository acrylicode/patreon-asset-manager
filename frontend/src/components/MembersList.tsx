import type { FormattedMember } from '../types/patreon';

interface Props {
  members: FormattedMember[];
  loading: boolean;
  error: string | null;
}

export function MembersList({ members, loading, error }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-4">
      <div className="flex items-center justify-between border-b pb-2">
        <h2 className="font-semibold text-lg">Active Patrons</h2>
        {!loading && (
          <span className="text-sm text-gray-400">{members.length} total</span>
        )}
      </div>

      {loading && (
        <p className="text-gray-400 text-sm py-4 text-center">Loading patrons...</p>
      )}

      {error && (
        <p className="text-red-500 text-sm">{error}</p>
      )}

      {!loading && !error && members.length === 0 && (
        <p className="text-gray-400 text-sm py-4 text-center">No active patrons found.</p>
      )}

      {!loading && members.map((m) => (
        <div key={m.id} className="flex items-center gap-3 py-2 border-b last:border-0">
          {m.imageUrl ? (
            <img
              src={m.imageUrl}
              alt={m.fullName}
              className="w-9 h-9 rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-gray-100 shrink-0 flex items-center justify-center text-gray-400 text-sm font-medium">
              {m.fullName.charAt(0).toUpperCase()}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{m.fullName}</p>
            {m.email && (
              <p className="text-xs text-gray-400 truncate">{m.email}</p>
            )}
          </div>

          <div className="text-right shrink-0 space-y-0.5">
            <p className="text-sm font-semibold text-green-600">
              {formatCents(m.currentlyEntitledAmountCents)}/mo
            </p>
            {m.nextChargeDate && (
              <p className="text-xs text-gray-400">
                next {formatDate(m.nextChargeDate)}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
