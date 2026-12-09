import React from 'react'
import { useRecipesContext } from './context/recipesContext';

const Testes = () => {
    const { data } = useRecipesContext();
    console.log(data)
  return (
    <div>
      oie
    </div>
  )
}

export default Testes
