import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: "./.env" });

import User from "../src/models/userModel.ts";

const email = "demo@apax.test";
const password = "Password123";

async function main() {
  await mongoose.connect(process.env.MONGO_URI as string);

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`User already exists: ${email}`);
    await mongoose.disconnect();
    return;
  }

  const user = await User.create({
    name: "Demo User",
    email,
    gender: "other",
    password,
    avatar: {
      public_id: "demo",
      url: "https://via.placeholder.com/150",
    },
  });

  console.log(`Created user: ${user.email} (${user._id})`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  try {
    await mongoose.disconnect();
  } catch {
    // ignore
  }
  process.exit(1);
});
