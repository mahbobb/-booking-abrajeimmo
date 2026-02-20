import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {

  /* =====================
     CITIES 🇲🇦
  ===================== */
  const cities = await prisma.city.createMany({
    data: [
      // Grandes métropoles
      { name: "Casablanca" },
      { name: "Rabat" },
      { name: "Salé" },
      { name: "Fès" },
      { name: "Meknès" },
      { name: "Marrakech" },
      { name: "Tanger" },
      { name: "Agadir" },
      { name: "Oujda" },
      { name: "Kenitra" },
      { name: "Tétouan" },

      // Axe Atlantique
      { name: "El Jadida" },
      { name: "Safi" },
      { name: "Essaouira" },
      { name: "Azemmour" },
      { name: "Asilah" },
      { name: "Larache" },

      // Nord
      { name: "Chefchaouen" },
      { name: "Al Hoceima" },
      { name: "Fnideq" },
      { name: "Martil" },
      { name: "M'diq" },

      // Oriental
      { name: "Nador" },
      { name: "Berkane" },
      { name: "Taourirt" },
      { name: "Jerada" },

      // Centre
      { name: "Béni Mellal" },
      { name: "Khouribga" },
      { name: "Settat" },
      { name: "Berrechid" },
      { name: "Oued Zem" },
      { name: "Fquih Ben Salah" },

      // Sud
      { name: "Ouarzazate" },
      { name: "Errachidia" },
      { name: "Tinghir" },
      { name: "Zagora" },
      { name: "Guelmim" },
      { name: "Tan-Tan" },
      { name: "Tarfaya" },

      // Sahara marocain
      { name: "Laâyoune" },
      { name: "Dakhla" },
      { name: "Smara" },
      { name: "Boujdour" },

      // Autres villes importantes
      { name: "Ifrane" },
      { name: "Azrou" },
      { name: "Midelt" },
      { name: "Sidi Slimane" },
      { name: "Sidi Kacem" },
      { name: "Youssoufia" },
      { name: "Kalaat Sraghna" },
    ],
    skipDuplicates: true,
  });

  /* =====================
     SECTORS
  ===================== */
  await prisma.sector.createMany({
    data: [
      // Casablanca (id: 1)
      { name: "Maarif", cityId: 1 },
      { name: "Gauthier", cityId: 1 },
      { name: "Bourgogne", cityId: 1 },
      { name: "Racine", cityId: 1 },
      { name: "Palmier", cityId: 1 },
      { name: "Californie", cityId: 1 },
      { name: "Ain Diab", cityId: 1 },
      { name: "Corniche", cityId: 1 },
      { name: "Anfa Place", cityId: 1 },
      { name: "Sidi Maarouf", cityId: 1 },
      { name: "Ain Sebaa", cityId: 1 },
      { name: "Hay Mohammadi", cityId: 1 },
      { name: "Bernoussi", cityId: 1 },
      { name: "Oasis", cityId: 1 },
      { name: "Beauséjour", cityId: 1 },
      { name: "Hay Hassani", cityId: 1 },
      { name: "Mandarona", cityId: 1 },
      { name: "Derb Sultan", cityId: 1 },
      { name: "Habous", cityId: 1 },
      { name: "Belvédère", cityId: 1 },
      { name: "Mers Sultan", cityId: 1 },
      { name: "Sidi Belyout", cityId: 1 },
      { name: "Les Hôpitaux", cityId: 1 },
      { name: "Quartier des Affaires", cityId: 1 },
      { name: "Sbata", cityId: 1 },
      { name: "Aïn Chock", cityId: 1 },

      // Rabat (id: 2)
      { name: "Agdal", cityId: 2 },
      { name: "Hay Riad", cityId: 2 },
      { name: "Souissi", cityId: 2 },
      { name: "Hassan", cityId: 2 },
      { name: "L'Océan", cityId: 2 },
      { name: "Médina", cityId: 2 },
      { name: "Kasbah des Oudayas", cityId: 2 },
      { name: "Yacoub El Mansour", cityId: 2 },
      { name: "Akkari", cityId: 2 },
      { name: "Océan", cityId: 2 },
      { name: "Hay Nahda", cityId: 2 },
      { name: "Aviation", cityId: 2 },
      { name: "Kébibat", cityId: 2 },
      { name: "Quartier Administratif", cityId: 2 },
      { name: "Touarga", cityId: 2 },
      { name: "Youssoufia", cityId: 2 },

      // Salé (id: 3)
      { name: "Bettana", cityId: 3 },
      { name: "Tabriquet", cityId: 3 },
      { name: "Hay Salam", cityId: 3 },
      { name: "Kariat Ouled Moussa", cityId: 3 },
      { name: "Hay Karima", cityId: 3 },
      { name: "Sidi Moussa", cityId: 3 },
      { name: "Laayayda", cityId: 3 },
      { name: "Bouknadel", cityId: 3 },

      // Fès (id: 4)
      { name: "Ville Nouvelle", cityId: 4 },
      { name: "Médina", cityId: 4 },
      { name: "Fès el-Jdid", cityId: 4 },
      { name: "Aïn Chkef", cityId: 4 },
      { name: "Zohour", cityId: 4 },
      { name: "Saâda", cityId: 4 },
      { name: "Atlas", cityId: 4 },
      { name: "Jnan El Ward", cityId: 4 },
      { name: "Mechouar", cityId: 4 },

      // Meknès (id: 5)
      { name: "Médina", cityId: 5 },
      { name: "Hamria", cityId: 5 },
      { name: "Borj Moulay Omar", cityId: 5 },
      { name: "Agdal", cityId: 5 },
      { name: "Boufakrane", cityId: 5 },
      { name: "Touargua", cityId: 5 },
      { name: "Ouislane", cityId: 5 },
      { name: "Hay Salam", cityId: 5 },

      // Marrakech (id: 6)
      { name: "Guéliz", cityId: 6 },
      { name: "Hivernage", cityId: 6 },
      { name: "Palmeraie", cityId: 6 },
      { name: "Médina", cityId: 6 },
      { name: "Sidi Youssef Ben Ali", cityId: 6 },
      { name: "Daoudiate", cityId: 6 },
      { name: "Massira", cityId: 6 },
      { name: "Semlalia", cityId: 6 },
      { name: "Ménara", cityId: 6 },
      { name: "Targa", cityId: 6 },
      { name: "Agdal", cityId: 6 },

      // Tanger (id: 7)
      { name: "Malabata", cityId: 7 },
      { name: "Centre-ville", cityId: 7 },
      { name: "Charf", cityId: 7 },
      { name: "Beni Makada", cityId: 7 },
      { name: "Bni Idder", cityId: 7 },
      { name: "Mountain", cityId: 7 },
      { name: "M'sallah", cityId: 7 },
      { name: "Old Mountain", cityId: 7 },
      { name: "California", cityId: 7 },

      // Agadir (id: 8)
      { name: "Founty", cityId: 8 },
      { name: "Talborjt", cityId: 8 },
      { name: "Hay Salam", cityId: 8 },
      { name: "Iligh", cityId: 8 },
      { name: "Dakhla", cityId: 8 },
      { name: "Quartier Industriel", cityId: 8 },
      { name: "Nouveau Talborjt", cityId: 8 },
      { name: "Cite al-Houda", cityId: 8 },

      // Oujda (id: 9)
      { name: "Médina", cityId: 9 },
      { name: "Al Qods", cityId: 9 },
      { name: "Nouvelle Ville", cityId: 9 },
      { name: "Bir Anzarane", cityId: 9 },
      { name: "Isly", cityId: 9 },
      { name: "Sidi Yahya", cityId: 9 },

      // Kenitra (id: 10)
      { name: "Médina", cityId: 10 },
      { name: "Sakia El Hamra", cityId: 10 },
      { name: "La Cigogne", cityId: 10 },
      { name: "Mimosas", cityId: 10 },
      { name: "Bir Rami", cityId: 10 },
      { name: "Quartier Administratif", cityId: 10 },

      // Tétouan (id: 11)
      { name: "Médina", cityId: 11 },
      { name: "Ensanche", cityId: 11 },
      { name: "M'diq", cityId: 11 },
      { name: "Martil", cityId: 11 },
      { name: "Caballo Negro", cityId: 11 },
      { name: "Malaliyine", cityId: 11 },

      // El Jadida (id: 12)
      { name: "Médina", cityId: 12 },
      { name: "Hay El Hikma", cityId: 12 },
      { name: "Diabet", cityId: 12 },
      { name: "Sidi Bouzid", cityId: 12 },
      { name: "Moulay Abdellah", cityId: 12 },

      // Safi (id: 13)
      { name: "Médina", cityId: 13 },
      { name: "Karia", cityId: 13 },
      { name: "El Ksiba", cityId: 13 },
      { name: "Jorf Lasfar", cityId: 13 },
      { name: "Hay Mohammadi", cityId: 13 },

      // Essaouira (id: 14)
      { name: "Médina", cityId: 14 },
      { name: "Ville Nouvelle", cityId: 14 },
      { name: "Diabat", cityId: 14 },
      { name: "Sidi Kaouki", cityId: 14 },

      // Asilah (id: 16)
      { name: "Médina", cityId: 16 },
      { name: "Station", cityId: 16 },
      { name: "Hay Raïsouni", cityId: 16 },

      // Larache (id: 17)
      { name: "Médina", cityId: 17 },
      { name: "Laâyoune", cityId: 17 },
      { name: "Souk Sebt", cityId: 17 },
      { name: "Bab El Oued", cityId: 17 },

      // Chefchaouen (id: 18)
      { name: "Médina", cityId: 18 },
      { name: "Issaguen", cityId: 18 },
      { name: "Bab Souk", cityId: 18 },

      // Al Hoceima (id: 19)
      { name: "Médina", cityId: 19 },
      { name: "Souk El Had", cityId: 19 },
      { name: "Quemado", cityId: 19 },
      { name: "Calabase", cityId: 19 },

      // Nador (id: 23)
      { name: "Médina", cityId: 23 },
      { name: "Kariat Arkmane", cityId: 23 },
      { name: "Oulad Moussa", cityId: 23 },
      { name: "Bni Ansar", cityId: 23 },

      // Béni Mellal (id: 27)
      { name: "Médina", cityId: 27 },
      { name: "Hay Tadamoun", cityId: 27 },
      { name: "Hay Mohammadi", cityId: 27 },
      { name: "Quartier Industriel", cityId: 27 },

      // Khouribga (id: 28)
      { name: "Centre-ville", cityId: 28 },
      { name: "Hay Najah", cityId: 28 },
      { name: "Oulad Ayad", cityId: 28 },
      { name: "Mine", cityId: 28 },

      // Settat (id: 29)
      { name: "Médina", cityId: 29 },
      { name: "Hay El Farah", cityId: 29 },
      { name: "Cité Universitaire", cityId: 29 },
      { name: "Bir Rami", cityId: 29 },

      // Ouarzazate (id: 33)
      { name: "Médina", cityId: 33 },
      { name: "Hay Tissint", cityId: 33 },
      { name: "Tabount", cityId: 33 },
      { name: "Ait Benhaddou", cityId: 33 },

      // Laâyoune (id: 40)
      { name: "Médina", cityId: 40 },
      { name: "Al Wahda", cityId: 40 },
      { name: "Al Massira", cityId: 40 },
      { name: "Hay El Qods", cityId: 40 },

      // Dakhla (id: 41)
      { name: "Centre-ville", cityId: 41 },
      { name: "Nouveau Dakhla", cityId: 41 },
      { name: "Bir Gandouz", cityId: 41 },
      { name: "Port de Dakhla", cityId: 41 },

      // Ifrane (id: 44)
      { name: "Centre-ville", cityId: 44 },
      { name: "Station de Ski", cityId: 44 },
      { name: "Cité Universitaire", cityId: 44 },

      // Azrou (id: 45)
      { name: "Centre-ville", cityId: 45 },
      { name: "Hay Al Wahda", cityId: 45 },
      { name: "Cèdre Gouraud", cityId: 45 },
    ],
    skipDuplicates: true,
  });

  /* =====================
     CATEGORIES
  ===================== */
  await prisma.category.createMany({
    data: [
      { name: "Appartement" },
      { name: "Villa" },
      { name: "Maison" },
      { name: "Studio" },
      { name: "Bureau" },
      { name: "Local commercial" },
      { name: "Terrains" },
    ],
    skipDuplicates: true,
  });

  /* =====================
     SUB CATEGORIES
  ===================== */
  await prisma.subCategory.createMany({
    data: [
      // Appartement
      { name: "Studio", categoryId: 1 },
      { name: "Duplex", categoryId: 1 },
      { name: "Meublé", categoryId: 1 },
      { name: "Non meublé", categoryId: 1 },

      // Villa
      { name: "Moderne", categoryId: 2 },
      { name: "Traditionnelle", categoryId: 2 },

      // Maison
      { name: "R+1", categoryId: 3 },
      { name: "R+2", categoryId: 3 },

      // Bureau
      { name: "Open Space", categoryId: 5 },
      { name: "Plateau", categoryId: 5 },

      // Local commercial
      { name: "Magasin", categoryId: 6 },
      { name: "Showroom", categoryId: 6 },

        // Terrains
        { name: "Agricole", categoryId: 7 },
        { name: "Constructible", categoryId: 7 },
        
    ],
    skipDuplicates: true,
  });
}

main()
  .then(() => console.log("✅ Seed réussi"))
  .catch(console.error)
  .finally(() => prisma.$disconnect());
