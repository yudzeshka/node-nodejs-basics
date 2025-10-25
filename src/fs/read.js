import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const read = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const fileToReadPath = path.join(baseDir, "files", "fileToRead.txt");

  try {
    const fileContent = await fs.readFile(fileToReadPath, "utf-8");
    console.log(fileContent);
  } catch (error) {
    if (error.code === "ENOENT") {
      throw new Error("FS operation failed");
    }
  }
};

await read();
