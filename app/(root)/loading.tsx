import { Spinner } from "@/components/ui/spinner";
export default function Loading() {
  return (
    <div className="w-screen h-dvh flex items-center justify-center">
      <Spinner className="size-8"></Spinner>
    </div>
  );
}
