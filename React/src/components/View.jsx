import React, { useEffect, useState } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import axios from 'axios';



    


const View= () => {
    const [users,setUsers]=useState([]);
    useEffect(()=>{
        axios.get("https://fakestoreapi.com/products")

        .then((response)=>{
            setUsers(response.data);
        })
        .catch((error)=>{
            console.log("Error fetching data:",error)
        })
    },[])
  return (
    <div>
      <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small" aria-label="a dense table">
        <TableHead>
          <TableRow>
            
            <TableCell><strong>title</strong></TableCell>
            <TableCell><strong>price</strong></TableCell>
            <TableCell ><strong>image</strong></TableCell>
            <TableCell ><strong>rating</strong></TableCell>
            
            
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map((user) => (
            <TableRow
              key={users.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {user.title}
              </TableCell>
              <TableCell >{user.price}</TableCell>
              <TableCell >
                <img src={user.image} alt={user.title} width="50" />
              </TableCell>
              <TableCell>{user.rating?.rate}({user.rating?.count})</TableCell>
              
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>

    </div>
  )
}

export default View


