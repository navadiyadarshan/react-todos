import Hero from '../Hero';

export default function HomeHero() {
  return (
    <Hero
      title={<>The to-do list that <em>remembers</em> what repeats</>}
      text="Write a daily or weekly task once. Complete it, and it comes back when it is due. Free, and no account needed."
    />
  );
}
