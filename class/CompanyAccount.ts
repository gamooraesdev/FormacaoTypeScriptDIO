import { EvilAccount } from "./EvilAccount"

export class CompanyAccount extends EvilAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (value: number): void => {
    if(this.validateStatus())
    this.balance += value
    console.log(`You take a loan off US$${value}. Current Balance US${this.balance}`)
  }
}
