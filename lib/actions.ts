"use server";

import { redirect } from "next/navigation";

export default async function handleFilter(formdata: FormData) {
  const searchData = formdata.get("q");
  const ratingData = formdata.get("rating");
  const sortData = formdata.get("sort");
  const params = new URLSearchParams(
    `rating=${ratingData}&sort=${sortData}${searchData && `&q=${searchData}`}`,
  );
  redirect(`/books?${params}`);
}
