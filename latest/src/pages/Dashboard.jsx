
import { useFinance } from "../../../components/FinanceContext"


export function Dashboard() {

const { transaction }= useFinance()


const totalIncome= transaction.filter((item)=>item.type ==="income")
.reduce((sum,item)=> sum + Number(item.amount),0);

const totalExpense= transaction.filter((item)=>item.type ==="expense")
.reduce((sum,item)=> sum + Number(item.amount),0);

const Balance= totalIncome-totalExpense

  
return(
  <div >
      <h1>Dashboard</h1>
      <h3>Total Income: Rs. {totalIncome}</h3>
      <h3>Total Expense: Rs. {totalExpense}</h3>
      <h2>Balance: Rs. {Balance}</h2>



    </div>

    
)
}