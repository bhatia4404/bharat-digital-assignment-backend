-- CreateTable
CREATE TABLE "State" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "State_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "District" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "stateId" INTEGER NOT NULL,

    CONSTRAINT "District_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MgnregaStats" (
    "id" SERIAL NOT NULL,
    "fin_year" TEXT NOT NULL,
    "month" TEXT NOT NULL,
    "districtId" INTEGER NOT NULL,
    "total_households_worked" INTEGER NOT NULL,
    "total_households_completed_100_days" INTEGER NOT NULL,
    "avg_days_employment_per_household" DOUBLE PRECISION NOT NULL,
    "total_wages" DOUBLE PRECISION NOT NULL,
    "ongoing_works" INTEGER NOT NULL,
    "avg_wage_rate_per_day" DOUBLE PRECISION NOT NULL,
    "women_persondays" INTEGER NOT NULL,
    "sc_persondays" INTEGER NOT NULL,
    "st_persondays" INTEGER NOT NULL,
    "differently_abled_persons_worked" INTEGER NOT NULL,
    "total_expenditure" DOUBLE PRECISION NOT NULL,
    "completed_works" INTEGER NOT NULL,

    CONSTRAINT "MgnregaStats_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "State_name_key" ON "State"("name");

-- CreateIndex
CREATE UNIQUE INDEX "District_name_key" ON "District"("name");

-- CreateIndex
CREATE UNIQUE INDEX "MgnregaStats_districtId_month_fin_year_key" ON "MgnregaStats"("districtId", "month", "fin_year");

-- AddForeignKey
ALTER TABLE "District" ADD CONSTRAINT "District_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MgnregaStats" ADD CONSTRAINT "MgnregaStats_districtId_fkey" FOREIGN KEY ("districtId") REFERENCES "District"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
