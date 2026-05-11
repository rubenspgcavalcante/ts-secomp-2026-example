import { getGreeting } from "./getGreeting";

const main = () => {
  const greetings = getGreeting({
    from: "Rubens",
    to: "Secomp 2026",
    date: new Date(),
  });

  console.log(greetings);
};

main();
