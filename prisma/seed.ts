import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Primero creamos un condominio al que pertenecerán los edificios
  const condominio = await prisma.condominio.create({
    data: {
      nombre: 'Condominio Las Palmeras',
      direccion: 'Av. Principal 123',
      telefono: '123-456-789',
      email: 'admin@laspalmeras.com',
      numEdificios: 12,
    },
  });

  // Array para almacenar las promesas de creación de edificios
  const edificiosPromises = [];

  // Crear 12 edificios
  for (let i = 1; i <= 12; i++) {
    const edificioPromise = prisma.edificio.create({
      data: {
        nombreEdificio: `Torre ${i}`,
        numPisos: Math.floor(Math.random() * 10) + 5, // Entre 5 y 15 pisos
        condominioId: condominio.id,
      },
    });
    edificiosPromises.push(edificioPromise);
  }

  // Ejecutar todas las promesas de creación de edificios
  const edificios = await Promise.all(edificiosPromises);
  
  console.log('Seed completado:');
  console.log('Condominio creado:', condominio);
  console.log('Edificios creados:', edificios.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  }); 