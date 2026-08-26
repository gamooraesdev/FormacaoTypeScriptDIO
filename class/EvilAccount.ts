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
    console.log('Sucess!')
  }

  getName = (): string => {
    return this.name
  }

  deposit = (value: number): void => {
    if(this.validateStatus()){
      this.balance += value
      console.log(`Us${value} Has been deposited in your account`)
    }
  }

  withdraw = (value: number): void => {
    if(this.validateStatus()){
      if(value <= this.balance){
        this.balance -= value
        console.log(`You withdraw US$${value}, current balance R$${this.balance}`)
      }
      console.log(`Not enough balance: US$${this.balance} avaliable!`)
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
