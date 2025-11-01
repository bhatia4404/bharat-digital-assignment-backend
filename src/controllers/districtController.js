import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// GET /api/districts
// Fetches all districts for the dropdown
export const getAllDistricts = async (req, res) => {
  try {
    const districts = await prisma.district.findMany({
      where: {
        state: {
          name: "UTTAR PRADESH", // Hardcoded for this project
        },
      },
      select: {
        name: true,
      },
      orderBy: {
        name: "asc",
      },
    });
    res.json(districts);
  } catch (error) {
    console.error(error); // Log the error
    res.status(500).json({ error: "Failed to fetch districts" });
  }
};

// GET /api/districts/:districtName/stats
// Fetches the main dashboard stats for a specific district
export const getDistrictStats = async (req, res) => {
  const { districtName } = req.params;
  const { month, year } = req.query; // e.g., ?month=Oct&year=2025-2026

  try {
    const stats = await prisma.mgnregaStats.findFirst({
      where: {
        district: {
          name: {
            equals: districtName,
            mode: "insensitive", // 'KANNAUJ' and 'kannauj' will both work
          },
        },
        month: month || "Oct", // Default to Oct if not provided
        fin_year: year || "2025-2026", // Default to 2025-2026
      },
    });

    if (!stats) {
      return res
        .status(404)
        .json({ error: "Data not found for this district" });
    }

    // TODO: You can add a second query here to get historical data for the chart

    res.json({ stats });
  } catch (error) {
    console.error(error); // Log the error
    res.status(500).json({ error: "Failed to fetch district stats" });
  }
};

// GET /api/districts/:districtName/community
// Fetches the community report data
export const getCommunityReport = async (req, res) => {
  const { districtName } = req.params;
  const { month, year } = req.query;

  try {
    const communityData = await prisma.mgnregaStats.findFirst({
      where: {
        district: {
          name: {
            equals: districtName,
            mode: "insensitive",
          },
        },
        month: month || "Oct",
        fin_year: year || "2025-2026",
      },
      select: {
        womenPersondays: true,
        scPersondays: true,
        stPersondays: true,
        differentlyAbledPersonsWorked: true,
      },
    });

    if (!communityData) {
      return res
        .status(404)
        .json({ error: "Data not found for this district" });
    }
    res.json(communityData);
  } catch (error) {
    console.error(error); // Log the error
    res.status(500).json({ error: "Failed to fetch community data" });
  }
};
