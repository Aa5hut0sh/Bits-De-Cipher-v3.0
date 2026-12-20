import { prisma } from "@repo/db/client";

const healthCheck = async (req: any, res: any) => {
  try {
    const dbStatus = await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      status: "ok",
      message: {
        server: "Server is Running",
        database: dbStatus
          ? "Database connection successful"
          : "Database connection failed",
      },
    });
  } catch (error) {
    res
      .status(500)
      .json({ status: "error", message: "Database connection failed" });
  }
};

export default healthCheck;
