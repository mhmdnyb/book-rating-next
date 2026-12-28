import { prisma } from "../lib/prisma";
export default async function Review() {
  const reviews = await prisma.review.findMany({ include: { user: true } });
  return reviews.map((review, index) => {
    return (
      <div key={index}>
        <h1>{review.user.name}</h1>
        <p>{review.comment}</p>
        <p>{review.rating}</p>
      </div>
    );
  });
}
