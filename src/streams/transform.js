import { Transform } from "stream";
import { pipeline } from "stream/promises";

class ReverseTransform extends Transform {
  _transform(chunk, encoding, callback) {
    this.push(chunk.toString().split("").reverse().join(""));
    callback();
  }
}

const transform = async () => {
  const reverseStream = new ReverseTransform();
  pipeline(process.stdin, reverseStream, process.stdout);
};

await transform();
