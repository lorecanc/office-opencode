import fs from "fs"
import { opencodePath } from "./_paths"

export function getPythonPath(): string {
  const venvPython = opencodePath("..", "venv", "bin", "python3")
  if (fs.existsSync(venvPython)) return venvPython
  return "python3"
}
