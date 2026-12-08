export function toRna(input: string): string {
  const key = new Map([
    ["G", "C"],
    ["C", "G"],
    ["T", "A"],
    ["A", "U"],
  ])

  return input
    .split("")
    .map((letter) => {
      const complement = key.get(letter)
      if (!complement) {
        throw new Error("Invalid input DNA.")
      }
      return complement
    })
    .join("")
}