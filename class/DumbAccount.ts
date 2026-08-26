import { EvilAccount } from "./EvilAccount";

export class DumbAccount extends EvilAccount{

    constructor(name: string, accountNumber: number){
    super(name, accountNumber)
    }

    deposit = (value: number): void => {
    if(this.validateStatus()){
      this.balance += value + 10
      console.log(`US$${value} has been deposited into your account.`)
    }
  }
}