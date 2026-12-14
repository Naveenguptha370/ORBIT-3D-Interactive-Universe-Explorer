import { describe, expect, it } from "vitest";
import {
  atmosphereFragmentShader,
  atmosphereVertexShader,
} from "@/components/solar-system/shaders/atmosphereShader";
import {
  solarFragmentShader,
  solarVertexShader,
} from "@/components/solar-system/shaders/solarShader";

describe("GLSL shaders", () => {
  it("defines required uniforms and main() entrypoints", () => {
    expect(atmosphereVertexShader).toContain("void main()");
    expect(atmosphereFragmentShader).toContain("uniform vec3 uColor");
    expect(solarVertexShader).toContain("void main()");
    expect(solarFragmentShader).toContain("uniform float uTime");
  });
});
