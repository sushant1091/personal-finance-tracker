import { createContext, useContext } from "react";

import useLocalstorage from '../latest/src/hooks/useLocalstorage'
import { FinanceExport } from "../financeItem";

export const FinanceContext = createContext();

export function FinanceProvider  ({children}) {

    const [transaction,setTransaction]=useLocalstorage(
        "transactions",
        FinanceExport
        
    )
  return (
<FinanceContext.Provider
value={{
  transaction,
  setTransaction
}}
>
  {children}
</FinanceContext.Provider>

  )
 
}

 export function useFinance(){
    return useContext(FinanceContext)
  }


    