import React, { useContext,useState } from 'react'
import { useFinance } from './FinanceContext';


export default function TransactionForm() {
    const [title, setTitle] = useState("");
    const [amount , setAmount] = useState("");
    const [type , setType] = useState("");
    const [date , setDate] = useState("");
    const [category , setCategory] = useState("");
    const [search, setSearch ]=useState("")
    const [filterType, setFilterType ]=useState("all")


  const {transaction,setTransaction}=useFinance()
   const [editingId, setEditingId]=useState(null)
  

    
const filteredTransaction =transaction.filter((item)=>{
 const matchesSearch= item.title.toLocaleLowerCase().includes(search.toLocaleLowerCase())
  const matchesType=filterType === 'all' || item.type === filterType;
  return matchesSearch && matchesType
})

const resetForm=()=>{
  setAmount("")
  setTitle("")
   setDate("")
   setType("")
   setCategory("")
}

 const handleEdit=(item)=>{
 setTitle(item.title);
  setAmount(String(item.amount));
  setType(item.type);
  setCategory(item.category);
  setDate(item.date);

  setEditingId(item.id);

 }

 const handleSubmit = (e)=> {
  e.preventDefault()

if (
  !title.trim() ||
  !amount.trim() ||
  Number(amount) <= 0 ||
  !date ||
  !type ||
  !category
) {
  alert("Please fill in all required fields.");
  return;
}

if(editingId!==null){
  setTransaction((prev)=>
  prev.map((item)=>item.id===editingId
? {  ...item,
    title: title.trim(),
    amount: Number(amount),
    type,
    category,
   date, } : item
)) 
}else{
  const newTransaction={
  id:Date.now(),
  title:title,
  amount:Number(amount),
  type:type,
  category,
  date,
  }

setTransaction((prev)=>[...prev, newTransaction])



  }
  resetForm()
}

 const handleClear=(id)=>{
setTransaction(
transaction.filter((item)=> item .id !==id)
)

if (editingId === id) {
      resetForm();
    }
  
 }

 const totalIncome=transaction.filter((item)=>item.type=== "income").reduce((total,item)=>total+ item.amount,0 )
 const totalExpense=transaction.filter((item)=>item.type=== "expense").reduce((total,item)=>total+ item.amount,0 )

 const balance=totalIncome-totalExpense

 
  return (
    
    <div>
      <div >
    <h3>Summary</h3>

    <p>Total Income: Rs. {totalIncome}</p>
    <p>Total Expense: Rs. {totalExpense}</p>
    <p>Balance: Rs. {balance}</p>
</div>
      <form onSubmit={handleSubmit}>
      <label> Search
        <input type='search' value={search} onChange={(e)=>setSearch(e.target.value)}>
        </input>
        </label>
    <label>Title
      <input type='text' value={title} onChange={(e)=>{setTitle(e.target.value)}} /></label>
      

     <label> Amount <input type='number' value={amount} onChange={(e)=>{setAmount(e.target.value)}} /></label>
     <label>
      <select value={category}onChange={(e)=>setCategory(e.target.value)}>
        <option value=''>Select category</option>
    <option value="food">Food</option>
    <option value="transport">Transport</option>
    <option value="rent">Rent</option>
    <option value="shopping">Shopping</option>
    <option value="entertainment">Entertainment</option>
    <option value="salary">Salary</option>
    <option value="other">Other</option>

      </select>
     </label>
<select 
value={type}
 onChange={(e)=>setType(e.target.value)}
  >
 <option value="">Select type</option>
<option value="income">IN</option>
<option value="expense">EN</option>
</select>

<br>
</br>
<button type="submit">
  {editingId !== null ? "Update Transaction" : "Add Transaction"}
</button>
<label className='date'>
  Date 
  <input type='date' value={date} onChange={(e)=>setDate(e.target.value)} >
  </input>
</label>
</form>


 <label>
        Filter by Type:
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>


{filteredTransaction.map((item) => (
        <div key={item.id}>
          <p>
            <strong>{item.title}</strong> : {item.amount} | {item.type} |{" "}
  {item.category} | {item.date}
          </p>

          <button onClick={() => handleClear(item.id)}>
            Clear
          </button>
          <button onClick={()=>handleEdit(item)} >
            Edit
          </button>
        </div>
      ))}



</div>

   
  )

}
