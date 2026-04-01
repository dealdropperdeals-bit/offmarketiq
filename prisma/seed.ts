import { prisma } from "@/db/prisma";
import { ensureLeadSeed } from "@/lib/server/seed";

async function main() {
  await ensureLeadSeed(prisma);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
