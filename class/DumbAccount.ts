import { EvilAccount } from "./EvilAccount";

export class DumbAccount extends EvilAccount{
    private dumb_check: boolean = true

    constructor(name: string, accountNumber: number){
    super(name, accountNumber)
    }

    deposit = (value: number): void => {
    if(this.validateStatus()){
      this.balance += value + 10
      console.log(`Us${value} Has been deposited in your account`)
    }
  }
}