export abstract class EvilAccount {
  private name: string
  private readonly accountNumber: number
  balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number){
    this.name = name
    this.accountNumber = accountNumber
  }

  setName = (name: string): void => {
    this.name = name
    console.log("Success!")
  }

  getName = (): string => {
    return this.name
  }

  deposit = (value: number): void => {
    if(this.validateStatus()){
      this.balance += value
      console.log(`US$${value} has been deposited into your account.`)
    }
  }

  withdraw = (value: number): void => {
    if(this.validateStatus()){
      if(value <= this.balance){
        this.balance -= value
        console.log(`You withdrew US$${value}. Current balance: US$${this.balance}`)
      }
      console.log(`Insufficient funds. Available balance: US$${this.balance}`)
    }
  }

  getBalance = (): void => {
    console.log(this.balance)
  }

  protected validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Invalid account')
  }
}
