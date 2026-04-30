import proverbs from "../egyptian_proverbs.json";

export function getRandomProverb() {
  const proverbsList = proverbs.egyptian_proverbs;


  const today = Math.floor(Date.now() / (1000 * 60 * 60 * 24));

  const index = today % proverbsList.length;

    const random = proverbsList[index];
    

  const randomProverb = random.proverb;
  const wordCount = randomProverb.split(/\s+/).length;
  const letterCount = randomProverb.replace(/\s/g, "").length;
  const words = randomProverb.trim().split(/\s+/);
console.log(randomProverb);

  return { randomProverb, wordCount, letterCount, words };
}
