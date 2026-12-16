import prisma from "@/lib/prisma";
import { formatNum } from "@/util/formatNum";
import { Card, Table, Title, Skeleton } from "@aomdev/ui";

const popularTypes = async () => {
  const groups = await prisma.bookings.groupBy({
    by: ["type"],
    where: { status: "completed" },
    _count: true,
    _sum: { quote: true }
  });

  return groups
    .map(group => ({
      type: group.type,
      value: {
        count: group._count,
        total: (group._sum.quote ?? 0) / 100
      }
    }))
    .sort((a, b) => b.value.count - a.value.count);
};

export async function PoplularShoots() {
  const shoots = await popularTypes();
  return (
    <Card>
      <Title order={2} className="font-heading font-medium text-2xl mb-6">
        Most popular bookings
      </Title>
      <Table className="w-full">
        <Table.Header>
          <Table.Row>
            <Table.Head>Type</Table.Head>
            <Table.Head>Count</Table.Head>
            <Table.Head>Total</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {shoots.map(shoot => {
            return (
              <Table.Row key={shoot.type}>
                <Table.Cell className="capitalize">{shoot.type}</Table.Cell>
                <Table.Cell>{shoot.value.count}</Table.Cell>
                <Table.Cell>
                  {formatNum(shoot.value.total, { currency: "USD", style: "currency" })}
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table>
    </Card>
  );
}

export function PopularShootsLoading() {
  const shoots = Array(5).fill(null);
  return (
    <Card className="">
      <Title order={2} className="font-heading font-medium text-2xl mb-6">
        Most popular bookings
      </Title>
      <Table className="w-full">
        <Table.Header>
          <Table.Row>
            <Table.Head>Type</Table.Head>
            <Table.Head>Count</Table.Head>
            <Table.Head>Total</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {shoots.map((_, key) => {
            return (
              <Table.Row key={key}>
                <Table.Cell className="capitalize">
                  <Skeleton animate rounded className="w-full h-4" />
                </Table.Cell>
                <Table.Cell className="capitalize">
                  <Skeleton animate rounded className="w-full h-4" />
                </Table.Cell>
                <Table.Cell className="capitalize">
                  <Skeleton animate rounded className="w-full h-4" />
                </Table.Cell>
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table>
    </Card>
  );
}