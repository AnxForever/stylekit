import { useRef, useState, type ChangeEvent, type CompositionEvent } from "react";

type TextControl = HTMLInputElement | HTMLTextAreaElement;

export function useCompositionInput(value: string, onChange: (value: string) => void) {
  const [draft, setDraft] = useState<string | null>(null);
  const composingRef = useRef(false);

  return {
    value: draft ?? value,
    onChange: (event: ChangeEvent<TextControl>) => {
      if (composingRef.current || (event.nativeEvent as InputEvent).isComposing) {
        setDraft(event.target.value);
        return;
      }
      setDraft(null);
      onChange(event.target.value);
    },
    onCompositionStart: (event: CompositionEvent<TextControl>) => {
      composingRef.current = true;
      setDraft(event.currentTarget.value);
    },
    onCompositionUpdate: (event: CompositionEvent<TextControl>) => {
      setDraft(event.currentTarget.value);
    },
    onCompositionEnd: (event: CompositionEvent<TextControl>) => {
      composingRef.current = false;
      setDraft(null);
      onChange(event.currentTarget.value);
    },
  };
}
