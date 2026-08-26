import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { DumbAccount } from './class/DumbAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log(peopleAccount)
peopleAccount.deposit(1000)
peopleAccount.withdraw(500)

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
companyAccount.deposit(1000)
companyAccount.getLoan(2000)
companyAccount.withdraw(5000)
console.log(companyAccount)

const dumbAccount: DumbAccount = new DumbAccount('DIO', 20)
dumbAccount.deposit(1000)
dumbAccount.getBalance()
console.log(companyAccount)