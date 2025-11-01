import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding ...");

  // Create the State.
  // upsert = update or insert. It prevents creating duplicates if you run the script again.
  const uttarPradesh = await prisma.state.upsert({
    where: { name: "UTTAR PRADESH" },
    update: {},
    create: {
      name: "UTTAR PRADESH",
    },
  });

  // Create the Districts
  const kannauj = await prisma.district.upsert({
    where: { name: "KANNAUJ" },
    update: {},
    create: {
      name: "KANNAUJ",
      stateId: uttarPradesh.id,
    },
  });

  const kushiNagar = await prisma.district.upsert({
    where: { name: "KUSHI NAGAR" },
    update: {},
    create: {
      name: "KUSHI NAGAR",
      stateId: uttarPradesh.id,
    },
  });

  // Create the Stats for Oct 2025 for Kannauj (from your CSV)
  await prisma.mgnregaStats.upsert({
    where: {
      // This is the unique key we defined in schema.prisma
      districtId_month_fin_year: {
        districtId: kannauj.id,
        month: "Oct",
        fin_year: "2025-2026",
      },
    },
    update: {}, // Don't update if it exists
    create: {
      districtId: kannauj.id,
      fin_year: "2025-2026",
      month: "Oct",
      totalHouseholdsWorked: 41665,
      totalHouseholdsCompleted100Days: 203,
      avgDaysEmploymentPerHousehold: 31,
      totalWages: 3321.24,
      ongoingWorks: 13236,
      avgWageRatePerDay: 250.47,
      womenPersondays: 417980,
      scPersondays: 384525,
      stPersondays: 38307,
      differentlyAbledPersonsWorked: 164,
      totalExpenditure: 5039.97,
      completedWorks: 3032,
    },
  });

  // Create the Stats for Oct 2025 for Kushi Nagar (from your CSV)
  await prisma.mgnregaStats.upsert({
    where: {
      districtId_month_fin_year: {
        districtId: kushiNagar.id,
        month: "Oct",
        fin_year: "2025-2026",
      },
    },
    update: {},
    create: {
      districtId: kushiNagar.id,
      fin_year: "2025-2026",
      month: "Oct",
      totalHouseholdsWorked: 56923,
      totalHouseholdsCompleted100Days: 458,
      avgDaysEmploymentPerHousehold: 34,
      totalWages: 4831.2, // This value was from our previous mock, as it's cut off in the snippet
      ongoingWorks: 23109,
      avgWageRatePerDay: 253.18,
      womenPersondays: 814401,
      scPersondays: 67502,
      stPersondays: 25824,
      differentlyAbledPersonsWorked: 458,
      totalExpenditure: 11643.85,
      completedWorks: 15447,
    },
  });

  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    // Gracefully close the database connection
    await prisma.$disconnect();
  });
