import type { PatreonUser, FormattedMembership } from '../types/patreon';

interface Props {
  user: PatreonUser;
  onLogout: () => void;
}

export function PatreonDashboard({ user, onLogout }: Props) {
  return (
    <div className="max-w-2xl w-full mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold">{user.fullName}</p>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
        <button
          onClick={onLogout}
          className="text-sm text-gray-400 hover:text-red-500 transition-colors"
        >
          Logout
        </button>
      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <div className="px-5 py-3 border-b flex items-center justify-between">
          <h2 className="font-semibold">Supporting</h2>
          <span className="text-sm text-gray-400">{user.memberships.length}</span>
        </div>

        {user.memberships.length === 0 ? (
          <p className="px-5 py-8 text-sm text-gray-400 text-center">
            Not currently supporting any creators.
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="px-5 py-2 text-left font-medium text-gray-500">Creator</th>
                <th className="px-5 py-2 text-left font-medium text-gray-500">Tier</th>
                <th className="px-5 py-2 text-left font-medium text-gray-500">Last Payment</th>
              </tr>
            </thead>
            <tbody>
              {user.memberships.map((m, i) => (
                <MembershipRow key={i} membership={m} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function MembershipRow({ membership: m }: { membership: FormattedMembership }) {
  return (
    <tr className="border-b last:border-0 hover:bg-gray-50">
      <td className="px-5 py-3">
        {m.creatorProfileUrl ? (
          <a href={m.creatorProfileUrl} target="_blank" rel="noopener noreferrer"
            className="font-medium hover:underline text-[#FF424D]">
            {m.creatorName ?? m.campaignName ?? '—'}
          </a>
        ) : (
          <p className="font-medium">{m.creatorName ?? m.campaignName ?? '—'}</p>
        )}
        <p className="text-gray-400 text-xs">ID: {m.creatorId}</p>
      </td>
      <td className="px-5 py-3 text-gray-700">
        {m.tierName ?? '—'}
      </td>
      <td className="px-5 py-3">
        <p>{formatDate(m.lastChargeDate)}</p>
        <p className={`text-xs ${m.lastChargeStatus === 'Paid' ? 'text-green-500' : 'text-red-400'}`}>
          {m.lastChargeStatus ?? '—'}
        </p>
      </td>
    </tr>
  );
}

function formatDate(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
