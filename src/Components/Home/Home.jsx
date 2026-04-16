import React, { useEffect, useState } from "react";
import Navbar from "../Nav/Navbar";
import './Home.css'
import Userapi from "./Userapi";

function Home(){
  const [Username, setUserName] = useState('')
  const [Userage, setUserAge] = useState('')
  const [Useremail, setUserEmail] = useState('')
  const [data, setData] = useState([])
  const [editId, setEditId] = useState(null)

  const handleSubmit = async (e) =>{
    e.preventDefault();

    const formData = {
      Username,
      Useremail,
      Userage
    };
    console.log(formData);
    try {
       if (editId) {
        await Userapi.put(`/user/${editId}`, formData);
        setEditId(null);
      }else {
        await Userapi.post("/user", formData);
      }

      // Clear form
      setUserName('');
      setUserAge('');
      setUserEmail('');
       getUser(); // 🔥 refresh table
    } catch (error) {
      console.log("Submit Error:", error);
    }

  }

  const getUser = async () =>{
      try{
        const response = await Userapi.get('/user')
        setData(response.data)
      }catch(error){
          console.log(error)
      }
  }

  useEffect(()=>{
    getUser()
  },[])

  // Edit Logic code
  const handleEdit = (user) => {
    setUserName(user.Username);
    setUserAge(user.Userage);
    setUserEmail(user.Useremail);

    setEditId(user.id); 
  };

  //Delete logic code
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;
    try {
      await Userapi.delete(`/user/${id}`);
      getUser();
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };


  return(
    <div>
    <header>
        <Navbar/>
    </header>
    <div className="main-container">
        <form onSubmit={handleSubmit}>
        <h2>Data Form</h2>
        <label>Username</label>
        <input type="text" value={Username} placeholder="Enter username" onChange={(e)=>setUserName(e.target.value)} required/>
        <label>Age</label>
        <input type="number" value={Userage} placeholder="Enter Age" onChange={(e)=>setUserAge(e.target.value)} required/>
        <label>Email</label>
        <input type="email" value={Useremail} placeholder="Enter Age" onChange={(e)=>setUserEmail(e.target.value)} required/>
        <button type="submit">{editId?"update" : "submit"}</button>
      </form>

      <div className="table-section">
        <h3>User List</h3>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((info)=>(
                <tr key={info.id}>
                   <td>{info.id}</td>
                  <td>{info.Username}</td>
                  <td>{info.Userage}</td>
                  <td>{info.Useremail}</td>
                  <td>
                    <button onClick={()=>handleEdit(info)}>Edit</button>
                    <button onClick={() => handleDelete(info.id)}>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div> 
    </div>
  )
}
export default Home;