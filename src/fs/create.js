import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const create = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const filePath = path.join(baseDir, "files", "fresh.txt");
  try {
    await fs.access(filePath);
    throw new Error("FS operation failed");
  } catch (error) {
    if (error.code === "ENOENT") {
      await fs.writeFile(filePath, "I am fresh and young");
    } else {
      throw new Error("FS operation failed");
    }
  }
};

await create();
