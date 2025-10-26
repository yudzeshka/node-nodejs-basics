import { createReadStream, createWriteStream } from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { fileURLToPath } from "url";
import { createGzip } from "zlib";

const compress = async () => {
  const baseDir = path.dirname(fileURLToPath(import.meta.url));
  const fileToCompressPath = path.join(baseDir, "files", "fileToCompress.txt");
  const fileCompressedPath = path.join(baseDir, "files", "archive.gz");

  const gzip = createGzip();

  const readableStream = createReadStream(fileToCompressPath);
  const writableStream = createWriteStream(fileCompressedPath);

  await pipeline(readableStream, gzip, writableStream);
};

await compress();
