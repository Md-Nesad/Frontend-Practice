import { format } from "date-fns";

export default function Home() {
  const today = format(new Date(), "MMMM do, yyyy");
  return (
    <div>
      <h1 className="text-center mt-10 text-3xl font-bold">
        Welcome to Home Page
        {` - ${today}`}
      </h1>
    </div>
  );
}
