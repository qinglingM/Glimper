export const createSeed = () => {
  const now = Date.now();
  const rand = Math.floor(Math.random() * 1_000_000);
  return (now + rand) >>> 0;
};
