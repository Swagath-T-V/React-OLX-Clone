import React, { useEffect, useState } from 'react'
import Login from "../../Pages/Login/Login"
import Navbar from '../../Components/Navbar/Navbar'
import Sell from '../Login/Sell'
import Card from '../../Components/Card/Card'
import { ItemsContext } from '../../Components/Context/Item'
import { fetchFromFireStore } from '../../Firebase'

function Home() {
 
    const [openModal ,setModal] = useState(false)
    const [openModalSell, setModalSell] = useState(false)

    const toggleModal = () => {
        setModal(!openModal)
    }
    const toggleModalSell = () => {
        setModalSell(!openModalSell)
    }

    const itemsCtx = ItemsContext();

    useEffect(()=>{
        const getItems = async () => {
            const datas = await fetchFromFireStore()
            itemsCtx ?.setItems(datas)
        }
        getItems()
    },[])

    useEffect(()=> {
        console.log("Updated Items" ,itemsCtx.items)
    },[itemsCtx.items]) 


  return (
    <div>
        <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
        <Login toggleModal={toggleModal} status={openModal}/>
        <Sell setItems={(itemsCtx).setItems} toggleModalSell={toggleModalSell} status={openModalSell}/>
        <Card items = {(itemsCtx).items || [] }/>
    </div>
  )
}

export default Home
