import { EvilAccount } from "./EvilAccount"

export class CompanyAccount extends EvilAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (value: number): void => {
    if(this.validateStatus())
    this.balance += value
    console.log(`You took out a loan of US$${value}. Current balance: US$${this.balance}`)
  }
}
