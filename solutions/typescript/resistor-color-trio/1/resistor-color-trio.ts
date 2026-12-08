const COLORS = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"]

let final : unknown

export function decodedResistorValue(colors:string[]) {
  const index1 : number = COLORS.indexOf(colors[0]);
  const index2 : number = COLORS.indexOf(colors[1]);
  const index3 : number = COLORS.indexOf(colors[2]);

  const result = (((index1*10) + index2)*10**index3)

  if (result > 999)
    {final =`${result/1000} kiloohms`}
    else if (result > 999999)
      {final =`${result/1000000} megaohms`}
    else if (result > 999999999)
      {final =`${result/1000000000} gigaohms`}
    else
      {final = `${result} ohms`};

    if (result > 999999999)
      {final =`${result/1000000000} gigaohms`}
    else if (result > 999999)
      {final =`${result/1000000} megaohms`}
    else if (result > 999)
      {final =`${result/1000} kiloohms`}    
    else
      {final = `${result} ohms`};
  
  return final
}
