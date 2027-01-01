"use client";
import { parseAsString, useQueryState } from "nuqs";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock } from "lucide-react";
const SORT_OPTIONS = [
  { value: "latest", label: "Latest Available" },
  { value: "highest", label: "Highest Rated" },
  { value: "A-Z", label: "Title (A–Z)" },
];
export default function ClientSelect() {
  const [sort, setSort] = useQueryState(
    "sort",
    parseAsString.withDefault("latest").withOptions({ shallow: false }),
  );

  return (
    <Select
      name="sort"
      defaultValue="latest"
      value={sort}
      items={SORT_OPTIONS}
      onValueChange={(e) => {
        setSort(e);
      }}
    >
      <SelectTrigger id="books-sort" aria-label="Sort books" className="w-44">
        <Clock
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          {SORT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
