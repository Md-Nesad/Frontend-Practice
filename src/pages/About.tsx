export default function About() {
  function identify<T>(arg: T): T {
    return arg;
  }

  let string = identify<string>("Hello TypeScript");
  let number = identify<number>(42);
  return (
    <div>
      <h1 className="text-center mt-10 text-3xl font-bold">About Page</h1>

      {console.log(typeof string)}
      {console.log(typeof number)}
    </div>
  );
}
