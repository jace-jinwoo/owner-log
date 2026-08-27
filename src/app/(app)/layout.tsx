import { AppShell } from "@/components/app-shell";
import { prisma } from "@/lib/prisma";
import { requirePageUser } from "@/lib/session";
import { yearMonth } from "@/lib/utils";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePageUser();
  const ym = yearMonth();
  const [shop, subscription, usage] = await Promise.all([
    prisma.shop.findUnique({ where: { userId: user.id } }),
    prisma.subscription.findUnique({ where: { userId: user.id } }),
    prisma.usageMonth.findUnique({ where: { userId_yearMonth: { userId: user.id, yearMonth: ym } } }),
  ]);

  return (
    <AppShell
      shopName={shop?.name}
      userName={user.name}
      email={user.email}
      used={usage?.used ?? 0}
      quota={subscription?.monthlyQuota ?? 5}
      plan={subscription?.plan ?? "FREE"}
    >
      {children}
    </AppShell>
  );
}
