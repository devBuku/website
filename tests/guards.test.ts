import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");

type SourceFile = { file: string; text: string };

function collect(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);

    if (entry.isDirectory()) {
      return collect(full);
    }

    return /\.(?:ts|tsx|css)$/.test(entry.name) ? [full] : [];
  });
}

const files: SourceFile[] = collect(SRC).map((file) => ({
  file: relative(SRC, file),
  text: readFileSync(file, "utf8"),
}));

function matches(pattern: RegExp): string[] {
  return files.flatMap(({ file, text }) =>
    [...text.matchAll(pattern)].map((match) => `${file}: ${match[0]}`),
  );
}

describe("design guards", () => {
  it("uses no rounded radius classes other than rounded-none", () => {
    expect(matches(/\brounded-(?!none\b)[a-z0-9[\]]+/g)).toEqual([]);
  });

  it("uses no shadow classes", () => {
    expect(matches(/\bshadow-[\w[\]]+/g)).toEqual([]);
  });

  it("uses no gradient classes or gradient functions", () => {
    expect(
      matches(
        /\b(?:bg-gradient|bg-linear|bg-radial|bg-conic)[\w[\]]*|gradient\(/g,
      ),
    ).toEqual([]);
  });
});

describe("dependency and font guards", () => {
  it("imports no icon library", () => {
    expect(
      matches(
        /from\s+["'](?:lucide-react|@?feather(?:-icons)?|@heroicons\/[\w/-]+|heroicons)[^"']*["']/g,
      ),
    ).toEqual([]);
  });

  it("uses neither Inter nor Roboto", () => {
    expect(matches(/\b(?:Inter|Roboto)\b/g)).toEqual([]);
  });
});
