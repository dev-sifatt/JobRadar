/**
 * Returns the Python executable to spawn for scraper workers.
 * Respects `PYTHON_BIN` if set; otherwise uses `python` on Windows and `python3` on POSIX/Linux.
 */
export function pythonExecutable(): string {
  const configured = process.env.PYTHON_BIN?.trim();
  if (configured) return configured;
  return process.platform === "win32" ? "python" : "python3";
}
