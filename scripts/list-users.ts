/**
 * Script pour lister tous les utilisateurs et leurs compteurs OTP
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function listUsers() {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      phone: true,
      name: true,
      otpSendCount: true,
      otpLockedUntil: true,
      otpLastSentAt: true,
    },
    orderBy: { id: "desc" },
    take: 10,
  });

  console.log("\n📋 Derniers utilisateurs:\n");

  if (users.length === 0) {
    console.log("Aucun utilisateur trouvé");
  } else {
    users.forEach((user) => {
      console.log(`ID: ${user.id}`);
      console.log(`  📞 Téléphone: ${user.phone}`);
      console.log(`  👤 Nom: ${user.name}`);
      console.log(`  📊 OTP envoyés: ${user.otpSendCount}`);

      if (user.otpLockedUntil && new Date(user.otpLockedUntil) > new Date()) {
        console.log(`  🔒 Verrouillé jusqu'à: ${user.otpLockedUntil}`);
      }

      if (user.otpLastSentAt) {
        console.log(`  ⏰ Dernier OTP: ${user.otpLastSentAt}`);
      }

      console.log("");
    });
  }

  await prisma.$disconnect();
}

listUsers().catch(console.error);
