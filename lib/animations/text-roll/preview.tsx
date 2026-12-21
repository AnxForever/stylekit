"use client";

import type { CSSProperties } from "react";
import { PreviewContainer } from "../previews/_shared";
import {
  getTextRollCharacters,
  getTextRollDelay,
  textRollCss,
} from "./index";

function TextRoll({ text }: { text: string }) {
  const characters = getTextRollCharacters(text);

  return (
    <button type="button" className="mp-text-roll">
      <span className="mp-text-roll-visual" aria-hidden="true">
        {characters.map((character, index) => (
          <span
            className="mp-text-roll-character"
            key={index}
            style={
              {
                "--mp-text-roll-delay": `${getTextRollDelay(index, characters.length)}ms`,
              } as CSSProperties
            }
          >
            <span className="mp-text-roll-sizer">{character}</span>
            <span className="mp-text-roll-face mp-text-roll-front">
              {character}
            </span>
            <span className="mp-text-roll-face mp-text-roll-back">
              {character}
            </span>
          </span>
        ))}
      </span>
      <span className="mp-text-roll-sr">{text}</span>
    </button>
  );
}

export function TextRollPreview() {
  return (
    <PreviewContainer bg="light">
      <div className="mp-text-roll-demo text-zinc-900 dark:text-zinc-100">
        <style>{textRollCss}</style>
        <TextRoll text="Design in motion" />
      </div>
    </PreviewContainer>
  );
}
