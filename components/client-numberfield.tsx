"use client";
import { parseAsFloat, useQueryState } from "nuqs";

import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/components/reui/number-field";

export default function ClientNumberField() {
  const [rating, setRating] = useQueryState(
    "rating",
    parseAsFloat.withDefault(5).withOptions({ shallow: false }),
  );
  return (
    <NumberField
      id="books-rating"
      name="rating"
      value={rating}
      min={0}
      max={5}
      step={0.5}
      size="lg"
      className="w-auto flex-row items-center gap-2"
      onValueChange={(e) => {
        setRating(e);
      }}
    >
      <NumberFieldScrubArea
        label="Min Rating (0–5)"
        className="whitespace-nowrap text-muted-foreground"
      />
      <NumberFieldGroup className="w-37">
        <NumberFieldDecrement />
        <NumberFieldInput aria-label="Minimum rating from 0 to 5" />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  );
}
