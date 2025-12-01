import React, { useRef, useState } from 'react'
import Categry from '../category/categry'
import Register from '../sale/saleRegister'
import Report from "../sale/saleReport"
// import Purchase from '../purchase/purchase'
import Employe from '../employ/employe'
import EmpDetail from '../employ/employdetail'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sell from '../purchase/purchase.2'
import Welcome from '../entry/welcom'
import Layout from '../layout'
import Login from '../Login/log'
import ProductList from '../product/product'
import Pyment from '../paymensts/payment'
import CardPage from '../paymensts/paymentDetail'
import History from '../history/historyDet'
import Dues from '../paymensts/duesAdd'
import Expense from '../paymensts/expenses/expense'



const ProjectThree = () => {
  const [empDetail, setEmpDetail] = useState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState(false);
  const [work, setWork] = useState(false);

  const remote = useRef();
  
  function sideBar(){
    setMode(true);
  }

  function lesSidebar(){
    setMode(false);
  }

  const sendData = (num) => {
    localStorage.setItem("selectedEmp", JSON.stringify(num));
    setEmpDetail(num);
  };

  const menuShow = () =>{
    setMenuOpen(true);
    remote.current.style.display = "none";
  }

  const menuClose = () => {
    setMenuOpen(false);
    remote.current.style.display = "block";
  }

  return (
    <BrowserRouter>
     
     <Layout
        menuShow={menuShow}
        menuClose={menuClose}
        menuOpen={menuOpen}
        remote={remote}
        myMode={mode}
        mySidebar={sideBar}
        sideBar={lesSidebar}
     >

            <Routes>
              <Route path="/register" element={<Register />} />
              <Route path="/" element={<Login/>} />
              <Route path="/welcome" element={<Welcome/>} />
              <Route path="/report" element={<Report />} />
              <Route path="/history" element={<History setwork={setWork}/>} />
              <Route path="/product" element={<ProductList />} />
              <Route path="/Payment" element={<Pyment work={work} setwork={setWork} />} />
              <Route path="/PaymentDet" element={<CardPage setwork={setWork}/>} />
              {/* <Route path="/purchase" element={<Purchase />} /> */}
              <Route path="/employ" element={<Employe sentdata={sendData} />} />
              <Route path="/empdetail" element={<EmpDetail personalData={empDetail} setempitem={setEmpDetail} />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/due" element={<Dues />} />
              <Route path="/expense" element={<Expense />} />
            </Routes>
      
        
          </Layout>
    </BrowserRouter>
  );
};

export default ProjectThree;
