export function isPangram(panagram:string) {
  const alphabet : string[] = ("abcdefhijklmnopqrstuvwxyz").split("");
  const sentence : string = panagram.toLowerCase();

  for (const letter of alphabet ) {
    if (!sentence.includes(letter)){
      return false;
    }
  }
  return true;
}
