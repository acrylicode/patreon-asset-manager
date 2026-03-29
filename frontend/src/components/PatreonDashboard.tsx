import type { PatreonUser, FormattedMembership } from '../types/patreon'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

interface Props {
  user: PatreonUser
}

export function PatreonDashboard({ user }: Props) {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base font-semibold">Supporting</CardTitle>
          <span className="text-sm text-muted-foreground">
            {user.memberships.length}{' '}
            {user.memberships.length === 1 ? 'creator' : 'creators'}
          </span>
        </CardHeader>
        <CardContent className="p-0">
          {user.memberships.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-muted-foreground">
              Not currently supporting any creators.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Creator</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Last Payment</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {user.memberships.map((m, i) => (
                  <MembershipRow key={i} membership={m} />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function MembershipRow({ membership: m }: { membership: FormattedMembership }) {
  const isPaid = m.lastChargeStatus === 'Paid'

  return (
    <TableRow>
      <TableCell className="font-medium">
        {m.creatorProfileUrl ? (
          <a
            href={m.creatorProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FF424D] hover:underline"
          >
            {m.creatorName ?? m.campaignName ?? '—'}
          </a>
        ) : (
          (m.creatorName ?? m.campaignName ?? '—')
        )}
      </TableCell>
      <TableCell>
        {m.tierName ? (
          <Badge variant="secondary">{m.tierName}</Badge>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell>
        <div className="flex flex-col gap-1">
          <span>{formatDate(m.lastChargeDate)}</span>
          {m.lastChargeStatus && (
            <Badge
              variant={isPaid ? 'default' : 'destructive'}
              className={
                isPaid
                  ? 'w-fit bg-emerald-100 text-emerald-700 hover:bg-emerald-100'
                  : 'w-fit'
              }
            >
              {m.lastChargeStatus}
            </Badge>
          )}
        </div>
      </TableCell>
    </TableRow>
  )
}

function formatDate(iso: string | null): string {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
