-- AlterTable
ALTER TABLE "Residente" ADD COLUMN     "cocheraId" INTEGER;

-- CreateTable
CREATE TABLE "Cochera" (
    "id" SERIAL NOT NULL,
    "numero" TEXT NOT NULL,
    "propietarioId" INTEGER NOT NULL,
    "estado" TEXT NOT NULL,
    "fechaAlquiler" TIMESTAMP(3),
    "fechaFinAlquiler" TIMESTAMP(3),

    CONSTRAINT "Cochera_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Vehiculo" (
    "id" SERIAL NOT NULL,
    "marca" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "placa" TEXT NOT NULL,
    "propietarioId" INTEGER NOT NULL,
    "cocheraId" INTEGER,

    CONSTRAINT "Vehiculo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Vehiculo_placa_key" ON "Vehiculo"("placa");

-- AddForeignKey
ALTER TABLE "Residente" ADD CONSTRAINT "Residente_cocheraId_fkey" FOREIGN KEY ("cocheraId") REFERENCES "Cochera"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cochera" ADD CONSTRAINT "Cochera_propietarioId_fkey" FOREIGN KEY ("propietarioId") REFERENCES "Propietario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vehiculo" ADD CONSTRAINT "Vehiculo_propietarioId_fkey" FOREIGN KEY ("propietarioId") REFERENCES "Propietario"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Vehiculo" ADD CONSTRAINT "Vehiculo_cocheraId_fkey" FOREIGN KEY ("cocheraId") REFERENCES "Cochera"("id") ON DELETE SET NULL ON UPDATE CASCADE;
