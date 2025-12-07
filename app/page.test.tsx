import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "./page";

test("Home page renders correctly", () => {
  // 1. Arrange & Act : On fait le rendu du composant en mémoire
  render(<Home />);

  // 2. Assert : On cherche si le texte existe dans le "document" virtuel
  // "getByRole heading" cherche une balise h1, h2, etc.
  const heading = screen.getByRole("heading", { level: 1, name: /En:core/i });

  expect(heading).toBeDefined();
});
