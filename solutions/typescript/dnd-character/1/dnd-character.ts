export class DnDCharacter {

  public strength : number = DnDCharacter.generateAbilityScore();
  public dexterity : number = DnDCharacter.generateAbilityScore();
  public constitution : number = DnDCharacter.generateAbilityScore();
  public intelligence : number = DnDCharacter.generateAbilityScore();
  public wisdom : number = DnDCharacter.generateAbilityScore();
  public charisma : number = DnDCharacter.generateAbilityScore();
  
  public static generateAbilityScore(): number {
    const dice1 : number = Math.floor(Math.random() * 6) + 1;
    const dice2 : number = Math.floor(Math.random() * 6) + 1;
    const dice3 : number = Math.floor(Math.random() * 6) + 1;
    const dice4 : number = Math.floor(Math.random() * 6) + 1;

   const totalScore : number = ((dice1 + dice2 + dice3 + dice4) - (Math.min(dice1, dice2, dice3, dice4)))

    return totalScore
  }

  public static getModifierFor(abilityValue: number): number {
    const constitutionMod : number = Math.floor((abilityValue - 10)/2);
    return constitutionMod
  }
  
  public hitpoints : number = 10 + DnDCharacter.getModifierFor(this.constitution);
}
