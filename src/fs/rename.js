import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const rename = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const oldFilePath = path.join(baseDir, "files", "wrongFilename.txt");
  const newFilePath = path.join(baseDir, "files", "properFilename.md");

  try {
    await fs.access(oldFilePath);
  } catch {
    throw new Error("FS operation failed");
  }

  try {
    await fs.access(newFilePath);
    throw new Error("FS operation failed");
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw new Error("FS operation failed");
    }
  }

  try {
    await fs.rename(oldFilePath, newFilePath);
  } catch {
    throw new Error("FS operation failed");
  }
};

await rename();
