export function getPerformanceReport() {
  const now = new Date();

  // Format as YYYY-MM-DD HH:mm:ss.SSS
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const millis = String(now.getMilliseconds()).padStart(3, "0");
  const time = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${millis}`;

  // Memory usage in MB
  const memoryUsage = process.memoryUsage().rss / (1024 * 1024);
  const memory = memoryUsage.toFixed(2);

  // Threads: number of CPU cores
  const threads = require("os").cpus().length;

  return {
    time,
    memory,
    threads 
  };
}