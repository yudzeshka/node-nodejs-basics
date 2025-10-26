import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Worker } from "node:worker_threads";

const performCalculations = async () => {
  const cpuCount = os.cpus().length;

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const workerPath = path.join(__dirname, "worker.js");

  const startFrom = 10;

  const results = await Promise.all(
    Array.from({ length: cpuCount }, (_, index) => {
      const n = startFrom + index;
      return new Promise((resolve) => {
        const worker = new Worker(workerPath, { stderr: true });

        const resolveResult = (value) => {
          resolve({ status: "resolved", data: value });
        };
        const rejectResult = () => {
          resolve({ status: "error", data: null });
        };

        worker.once("message", resolveResult);
        worker.once("error", rejectResult);
        worker.once("exit", (code) => {
          if (code !== 0) rejectResult();
        });

        worker.postMessage(n);
      });
    })
  );

  console.log(results);
};

await performCalculations();
