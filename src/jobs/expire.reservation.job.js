const cron = require("node-cron");
const prisma = require("../../prisma/prisma");

cron.schedule("*/10 * * * * *", async () => {
  try {

    const expiredReservations =
      await prisma.reservation.findMany({
        where: {
          status: "ACTIVE",
          expiresAt: {
            lte: new Date(),
          },
        },
      });

    for (const reservation of expiredReservations) {

      // already expired
      await prisma.reservation.update({
        where: {
          id: reservation.id,
        },
        data: {
          status: "EXPIRED",
        },
      });

      // stock restore
      await prisma.product.update({
        where: {
          id: reservation.productId,
        },
        data: {
          stock: {
            increment: 1,
          },
        },
      });

      console.log("Reservation expired");
    }

  } catch (err) {
    console.log(err);
  }
});