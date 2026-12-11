export class Matrix {
  private grid: number[][];
  
  constructor(input:string) {
    this.grid = input.split('\n').map((row) => row.split(' ').map(Number));
  }

  get rows(): number[][] {
    return this.grid;
  }

  get columns(): unknown {
  const result: number[][] = [];
 
  for (let i = 0; i < this.grid[0].length; i++) {
    result.push(this.grid.map((row) => row[i]));
  }
 
  return result;
  }
}
