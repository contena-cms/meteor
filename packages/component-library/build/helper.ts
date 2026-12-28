import path from "path";
import fs from "fs";
import { createRequire } from "node:module";
import type { Plugin } from "vite";

const requireFromHelper = createRequire(path.join(__dirname, "helper.ts"));

const interFontNames = ["Inter-roman", "Inter-italic"] as const;
const interFontOutputDirectory = "assets/fonts";

// Helper to convert kebab-case to PascalCase
export function toPascalCase(str: string): string {
  return str
    .replace(/([-_][a-z])/gi, (group) => group.toUpperCase().replace("-", "").replace("_", ""))
    .replace(/^[a-z]/, (firstChar) => firstChar.toUpperCase());
}

/**
 * This method searches for all .vue components
 * in the src directory recursively and returns them as an
 * object containing the component name as the key
 * and the component path as the value.
 *
 * The component name is the PascalCase version of the file name.
 * The component path is the absolute path to the file.
 */
export function getAllComponents() {
  const componentsDir = path.resolve(__dirname, "../src");
  const components: Record<string, string> = {};

  function walk(dir: string) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        walk(filePath);
      } else if (file.endsWith(".vue")) {
        // Get component name without extension and convert to PascalCase
        const compNameRaw = path.basename(file, ".vue");
        const compName = toPascalCase(compNameRaw);
        components[compName] = filePath;
      }
    }
  }

  walk(componentsDir);

  return components;
}

function toRelativeImportPath(fromFileName: string, toFileName: string): string {
  let relativePath = path.posix.relative(path.posix.dirname(fromFileName), toFileName);

  if (!relativePath.startsWith(".")) {
    relativePath = `./${relativePath}`;
  }

  return relativePath;
}

// Keep nested declarations for relative imports and provide the same flat entry points as JS.
export function writeComponentDeclarations(
  components: Record<string, string>,
  directories: string[],
) {
  const sourceRoot = path.resolve(__dirname, "../src");

  for (const [name, file] of Object.entries(components)) {
    // The story-only example is not part of the declaration program.
    if (!name.startsWith("Mt")) {
      continue;
    }

    const sourcePath = path.relative(sourceRoot, file).split(path.sep).join("/");
    const modulePath = "./" + sourcePath.replace(/\.vue$/, "");
    const declaration = `export { default } from "${modulePath}";\nexport * from "${modulePath}";\n`;

    for (const directory of directories) {
      const output = path.resolve(__dirname, "..", directory);
      if (!fs.existsSync(path.join(output, modulePath + ".d.ts"))) {
        throw new Error(`Missing component declaration for ${name} in ${directory}`);
      }

      fs.writeFileSync(path.join(output, name + ".d.ts"), declaration);
    }
  }
}

// Read the generated icon-kit rules once. Only MtIcon needs the intrinsic sizes.
export function readIconDimensions() {
  const file = requireFromHelper.resolve("@contena-cms/meteor-icon-kit/icons/meteor-icon-kit.css");
  const css = fs.readFileSync(file, "utf8");
  const rule = /#meteor-icon-kit__([\w-]+)\s*\{\s*width: ([\d.]+px);\s*height: ([\d.]+px);\s*\}/g;
  const dimensions: Record<string, [string, string]> = {};

  for (const [, name, width, height] of css.matchAll(rule)) {
    dimensions[name] = [width, height];
  }

  const count = Object.keys(dimensions).length;
  if (!count || count !== css.split("#meteor-icon-kit__").length - 1) {
    throw new Error("Could not read all icon dimensions from meteor-icon-kit.css");
  }

  return dimensions;
}

function getInterUiPackageDirectory(): string {
  return path.dirname(requireFromHelper.resolve("inter-ui/package.json"));
}

function getInterFontCss(): string {
  const cssPath = path.resolve(__dirname, "../src/assets/css/fonts/inter.font.css");
  let css = fs.readFileSync(cssPath, "utf-8");

  for (const fontName of interFontNames) {
    css = css.replaceAll(
      `~inter-ui/Inter (web)/${fontName}.var.woff2?v=3.19`,
      `./${interFontOutputDirectory}/${fontName}.woff2`,
    );
  }

  if (css.includes("~inter-ui")) {
    throw new Error("The generated font CSS still contains unresolved inter-ui asset references.");
  }

  return css;
}

function readFileAsUint8Array(filePath: string): Uint8Array<ArrayBuffer> {
  const buffer = fs.readFileSync(filePath);
  const bytes = new Uint8Array(buffer.byteLength);
  bytes.set(buffer);

  return bytes;
}

/**
 * Emits dist/fonts.css, which backs the public "./font.css" export, plus
 * its WOFF2 files without passing font URLs through Vite library mode.
 */
export function emitInterFontAssets(): Plugin {
  return {
    name: "emit-inter-font-assets",
    apply: (config, { command }) => {
      return command === "build" && !!config.build?.lib;
    },
    generateBundle() {
      const fontCssFileName = "fonts.css";
      const interUiPackageDirectory = getInterUiPackageDirectory();

      this.emitFile({
        type: "asset",
        fileName: fontCssFileName,
        source: getInterFontCss(),
      });

      for (const fontName of interFontNames) {
        this.emitFile({
          type: "asset",
          fileName: `${interFontOutputDirectory}/${fontName}.woff2`,
          source: readFileAsUint8Array(
            path.join(interUiPackageDirectory, `Inter (web)/${fontName}.var.woff2`),
          ),
        });
      }

      this.emitFile({
        type: "asset",
        fileName: `${interFontOutputDirectory}/LICENSE.txt`,
        source: fs.readFileSync(path.join(interUiPackageDirectory, "LICENSE.txt"), "utf-8"),
      });
    },
  };
}

/**
 * Vite/Rollup plugin to inject CSS imports into JS chunks during build.
 * Ensures that any CSS imported by a chunk is also imported at runtime.
 */
export function libInjectCss(): Plugin {
  return {
    name: "lib-inject-css",
    apply: (config, { command }) => {
      return command === "build" && !!config.build?.lib;
    },
    enforce: "post",
    generateBundle(options, bundle) {
      for (const key in bundle) {
        const chunk = bundle[key];

        // Only process JS chunks
        if (chunk.type === "chunk") {
          const jsFileName = chunk.fileName; // e.g., "esm/MtButton.js"
          let cssFileName = "";

          // 1. Try to get the CSS filename from Vite's metadata
          if (chunk.viteMetadata?.importedCss.size) {
            cssFileName = Array.from(chunk.viteMetadata.importedCss)[0];
          }

          // 2. Fallback: Predict the CSS name based on your file structure
          if (!cssFileName) {
            // Get base name: "MtButton"
            const baseName = path.basename(jsFileName, path.extname(jsFileName));

            // Convert PascalCase to kebab-case: "MtButton" -> "mt-button"
            const kebabName = baseName.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

            // Expected CSS file at root: "mt-button.css"
            const expectedCss = `${kebabName}.css`;

            // Check if this file actually exists in the bundle
            if (bundle[expectedCss]) {
              cssFileName = expectedCss;
            }
          }

          // 3. Inject the import if a matching CSS file was found
          if (cssFileName) {
            const relativePath = toRelativeImportPath(jsFileName, cssFileName);
            const importStatement =
              options.format === "cjs"
                ? `require('${relativePath}');`
                : `import '${relativePath}';`;

            if (!chunk.code.includes(importStatement)) {
              // Keep CommonJS strict mode at the start of the file.
              const prologue = '"use strict";';
              if (chunk.code.startsWith(prologue)) {
                chunk.code = `${prologue}\n${importStatement}${chunk.code.slice(prologue.length)}`;
              } else {
                chunk.code = `${importStatement}\n${chunk.code}`;
              }
            }
          }
        }
      }
    },
  };
}
