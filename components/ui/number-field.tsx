"use client";
import { useRouter } from "next/navigation";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/components/reui/number-field";
export default function ClientNumberField({
  defaultRating,
}: {
  defaultRating: number;
}) {
  const router = useRouter();
  return (
    <NumberField
      onValueChange={(e) => {
        if (e !== null) {
          router.push(`?rating=${e}`);
        }
      }}
      id="books-rating"
      name="rating"
      defaultValue={defaultRating}
      min={0}
      max={5}
      step={0.5}
      size="lg"
      className="w-auto flex-row items-center gap-2"
    >
      <NumberFieldScrubArea
        label="Min Rating (0–5)"
        className="whitespace-nowrap text-muted-foreground"
      />
      <NumberFieldGroup className="w-35">
        <NumberFieldDecrement />
        <NumberFieldInput aria-label="Minimum rating from 0 to 5" />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  );
}
