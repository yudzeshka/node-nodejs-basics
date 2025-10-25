import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const list = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const directoryPath = path.join(baseDir, "files");
  try {
    const fileNames = [...(await fs.readdir(directoryPath))];
    console.log(fileNames);
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error("FS operation failed");
    }
  }
};

await list();
