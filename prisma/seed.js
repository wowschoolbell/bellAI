// @ts-nocheck
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const Standards = [
  { name: "Grade Pre-KG" },
  { name: "Grade LKG" },
  { name: "Grade UKG" },
  { name: "Grade I" },
  { name: "Grade II" },
  { name: "Grade III" },
  { name: "Grade IV" },
  { name: "Grade V" },
  { name: "Grade VI" },
  { name: "Grade VII" },
  { name: "Grade VIII" },
  { name: "Grade IX" },
  { name: "Grade X" },
  { name: "Grade XI" },
  { name: "Grade XII" },
];

const states = [
  { name: 'Andhra Pradesh' },
  { name: 'Arunachal Pradesh' },
  { name: 'Assam' },
  { name: 'Bihar' },
  { name: 'Chhattisgarh' },
  { name: 'Goa' },
  { name: 'Gujarat' },
  { name: 'Haryana' },
  { name: 'Himachal Pradesh' },
  { name: 'Jharkhand' },
  { name: 'Karnataka' },
  { name: 'Kerala' },
  { name: 'Madhya Pradesh' },
  { name: 'Maharashtra' },
  { name: 'Manipur' },
  { name: 'Meghalaya' },
  { name: 'Mizoram' },
  { name: 'Nagaland' },
  { name: 'Odisha' },
  { name: 'Punjab' },
  { name: 'Rajasthan' },
  { name: 'Sikkim' },
  { name: 'Tamil Nadu' },
  { name: 'Telangana' },
  { name: 'Tripura' },
  { name: 'Uttar Pradesh' },
  { name: 'Uttarakhand' },
  { name: 'West Bengal' },
];

const boards = [
  { name: 'CBSE' },
  { name: 'Tamil Nadu State Board' },
];

async function main() {
  for (const state of states) {
    await prisma.state.upsert({
      where: { name: state.name },
      update: {},
      create: state,
    });
  }

  for (const standard of Standards) {
    await prisma.standard.upsert({
      where: { name: standard.name },
      update: {},
      create: standard,
    });
  }

  for (const board of boards) {
    await prisma.board.upsert({
      where: { name: board.name },
      update: {},
      create: board,
    });
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
