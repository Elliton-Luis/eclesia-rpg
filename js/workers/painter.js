import { runJob } from './jobs.js';

self.onmessage = ({ data }) => {
  const result = runJob(data.job);
  result.image = result.image.transferToImageBitmap();
  self.postMessage({ key: data.key, result }, [result.image]);
};
