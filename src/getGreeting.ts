type GreetMessage = {
  from: string;
  to: string;
  date: Date;
};

export const getGreeting = ({ to, from, date }: GreetMessage): string => {
  return `[Sent on: ${date.toISOString()}] Hello ${to}, I'm ${from}!`;
};
