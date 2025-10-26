import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const remove = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const filePath = path.join(baseDir, "files", "fileToRemove.txt");
  try {
    await fs.unlink(filePath);
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error("FS operation failed");
    }
  }
};

await remove();
