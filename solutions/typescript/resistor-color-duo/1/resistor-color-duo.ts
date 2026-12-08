const COLORS = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"];

export function decodedValue(colors:string[]) {
  const list = colors.slice(0,2)
  const index1 : number = COLORS.indexOf(list[0]);
  const index2 : number = COLORS.indexOf(list[1]);
  const result = ((index1*10) + index2)
  return result
}
