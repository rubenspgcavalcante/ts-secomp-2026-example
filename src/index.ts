type GreetMessage = {
  from: string;
  to: string;
  date: Date;
};

const getGreeting = ({ to, from, date }: GreetMessage): string => {
  return `[Sent on: ${date.toISOString()}] Hello ${to}, I'm ${from}!`;
};

const main = () => {
  const greetings = getGreeting({
    from: "Rubens",
    to: "Secomp 2026",
    date: new Date(),
  });

  console.log(greetings);
};

main();
