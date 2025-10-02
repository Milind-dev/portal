const SuperAdmin = require("../userModel/superAdminModel");
const bcrypt = require("bcryptjs");

// const seedSuperAdmin = async () => {
//   try {
//     const existing = await SuperAdmin.findOne({
//       email: process.env.SUPERADMIN_EMAIL,
//     });
//     console.log("5555555", existing);

//     if (!existing) {
//       // const hashedPassword = await bcrypt.hash(
//       //   process.env.SUPERADMIN_PASSWORD,
//       //   10
//       // );

//       // console.log("666666 ", hashedPassword);
//       await SuperAdmin.create({
//         name: "Super Admin",
//         email: process.env.SUPERADMIN_EMAIL,
//         // password: hashedPassword,
//         password: process.env.SUPERADMIN_PASSWORD,
//         role: "superadmin",
//       });

//       console.log("✅ Superadmin seeded successfully", SuperAdmin);
//     } else {
//       console.log("ℹ️ Superadmin already exists");
//     }
//   } catch (err) {
//     console.error("❌ Superadmin seeding failed:", err.message);
//   }
// };

const seedSuperAdmin = async () => {
  try {
    const existing = await SuperAdmin.findOne({
      email: process.env.SUPERADMIN_EMAIL,
    });

    if (!existing) {
      const hashedPassword = await bcrypt.hash(
        process.env.SUPERADMIN_PASSWORD,
        10
      );
      console.log(hashedPassword);

      await SuperAdmin.create({
        name: "Super Admin",
        email: process.env.SUPERADMIN_EMAIL,
        password: hashedPassword,
        role: "superadmin",
      });

      console.log("✅ Superadmin seeded successfully");
    } else {
      console.log("ℹ️ Superadmin already exists");
    }
  } catch (err) {
    console.error("❌ Seeding failed:", err.message);
  }
};

const testLogin = async (plainPassword) => {
  try {
    const admin = await SuperAdmin.findOne({
      email: process.env.SUPERADMIN_EMAIL,
    });

    if (!admin) {
      console.log("❌ No SuperAdmin found in DB");
      return;
    }

    const isMatch = await bcrypt.compare(plainPassword, admin.password);
    if (isMatch) {
      console.log("✅ Login successful! Password matches.");
    } else {
      console.log("❌ Login failed! Wrong password.");
    }
  } catch (err) {
    console.error("❌ Login check failed:", err.message);
  }
};
module.exports = { seedSuperAdmin, testLogin };
