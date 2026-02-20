/**
 * Script pour réinitialiser les compteurs OTP d'un utilisateur
 * Utilisation: npx tsx scripts/reset-otp.ts +212XXXXXXXXX
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function resetOtp() {
  const phone = process.argv[2];

  if (!phone) {
    console.error("❌ Usage: npx tsx scripts/reset-otp.ts +212XXXXXXXXX");
    process.exit(1);
  }

  console.log(`🔄 Réinitialisation des compteurs OTP pour ${phone}...`);

  const result = await prisma.user.updateMany({
    where: { phone },
    data: {
      otpSendCount: 0,
      otpAttemptCount: 0,
      otpLockedUntil: null,
      otpLastSentAt: null,
      otpExpiresAt: null,
      otpHash: null,
    },
  });

  if (result.count === 0) {
    console.log(`⚠️  Aucun utilisateur trouvé avec ce numéro`);
  } else {
    console.log(`✅ Compteurs réinitialisés pour ${result.count} utilisateur(s)`);
  }

  await prisma.$disconnect();
}

resetOtp().catch(console.error);
