import { MathFigureSpec } from "./types";

export interface FigureValidationResult {
  ok: boolean;
  warnings: string[];
  errors: string[];
}

export function validateFigureSpec(
  figure: MathFigureSpec | null | undefined,
): FigureValidationResult {
  if (!figure) {
    return { ok: false, warnings: [], errors: ["figureSpec is null"] };
  }

  const errors: string[] = [];
  const warnings: string[] = [];

  if (figure.kind === "geometry2d") {
    for (const [a, b] of figure.segments) {
      if (!figure.points[a]) errors.push(`Segment endpoint "${a}" not in points`);
      if (!figure.points[b]) errors.push(`Segment endpoint "${b}" not in points`);
    }

    for (const [id, [x, y]] of Object.entries(figure.points)) {
      if (!Number.isFinite(x) || !Number.isFinite(y)) {
        errors.push(`Point "${id}" has non-finite coordinates`);
      }
    }

    if (figure.figureType === "triangle" && Object.keys(figure.points).length !== 3) {
      warnings.push("Triangle should have exactly 3 points");
    }
  }

  if (figure.kind === "solid3d") {
    if (figure.width !== undefined && figure.width <= 0) errors.push("width must be positive");
    if (figure.height !== undefined && figure.height <= 0) errors.push("height must be positive");
    if (figure.depth !== undefined && figure.depth <= 0) errors.push("depth must be positive");
    if (figure.radius !== undefined && figure.radius <= 0) errors.push("radius must be positive");

    if (figure.solidType === "prism") {
      if (!figure.base?.sides || figure.base.sides < 3) {
        errors.push("Prism base must have at least 3 sides");
      }
      if (!figure.base?.edge || figure.base.edge <= 0) {
        errors.push("Prism base.edge must be positive");
      }
      if (!figure.height || figure.height <= 0) {
        errors.push("Prism height must be positive");
      }
    }

    if (figure.solidType === "cube") {
      const dims = [figure.width, figure.depth, figure.height].filter(
        (v): v is number => v !== undefined,
      );
      const allEqual = dims.every((v) => v === dims[0]);
      if (dims.length === 3 && !allEqual) {
        warnings.push("Cube has unequal dimensions");
      }
    }
  }

  return { ok: errors.length === 0, warnings, errors };
}
