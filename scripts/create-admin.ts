import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = "actiona2019@gmail.com";
  const phone = "+212000000001"; // téléphone réservé admin
  const plainPassword = "1975/*-2026";

  const passwordHash = await bcrypt.hash(plainPassword, 12);

  const admin = await prisma.user.upsert({
    where: { email },
    create: {
      name: "Admin",
      email,
      phone,
      passwordHash,
      role: "ADMIN",
      active: true,
      phoneVerified: true,
    },
    update: {
      passwordHash,
      role: "ADMIN",
      active: true,
    },
  });

  console.log("✅ Admin créé / mis à jour :");
  console.log("   Email :", admin.email);
  console.log("   Tél   :", admin.phone);
  console.log("   Rôle  :", admin.role);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
