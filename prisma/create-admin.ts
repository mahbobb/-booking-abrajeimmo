/**
 * Script de création d'un compte admin de test
 * Usage: npx tsx prisma/create-admin.ts
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const phone = "+212600000001";
  const password = "Admin1234!";
  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.upsert({
    where: { phone },
    update: {
      passwordHash,
      active: true,
      role: "ADMIN",
    },
    create: {
      phone,
      name: "Admin",
      passwordHash,
      active: true,
      role: "ADMIN",
    },
  });

  console.log("✅ Compte admin créé/mis à jour :");
  console.log("   Téléphone :", phone);
  console.log("   Mot de passe :", password);
  console.log("   ID :", admin.id);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
