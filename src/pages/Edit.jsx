import { Box, Button, FormControl, InputLabel, MenuItem, Paper, Select, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from "axios"
import { toast } from 'react-toastify'
import { baseUrl } from '../api'

export default function Edit() {
  //const params=useParams()
  //console.log(params.id)
  const{id} =useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: "",
    amount: 0,
    category: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const fetchSingleExpense=async()=>{
    try {
      const res=await axios.get(`${baseUrl}/api/expense/view/${id}`)
     // console.log(res.data)
      if (res.data.success) {
        setFormData(res.data.expenseDetails)
        toast.success(res.message)
        } else {
        toast.error(res.message)
      }
    } catch (error) {
      console.log(error)
      
    }
  }
  useEffect(()=>{
    fetchSingleExpense()
  },[])
  // console.log(formData)
  const handleSubmit = async () => {
    // console.log(formData)
    //const res=await axios.post()
    setIsLoading(true)
    try {
      const res = await axios.put(`${baseUrl}/api/expense/edit/${id}`, formData)
      //console.log(res)
      if (res.data.success) {
        toast.success(res.data.message)
        setTimeout(()=>{navigate("/")
        },2000)
        
      } else {
        toast.error(res.data.message)
      }
    } catch (error) {
      console.log(error)
    }finally{
       setTimeout(()=>{setIsLoading(false)
        },2000)
    }
  }
  return (
    <Box>
      <Box sx={{ textAlign: "center" }}>
        <Typography varient="h4"> Add expense details</Typography>
      </Box>
      <Box sx={{ p: 4, display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Paper sx={{ width: "70%", p: 3 }}>
          
          <TextField value={formData.value} fullWidth onChange={(e) => setFormData({ ...formData, title: e.target.value })} label="enter expense title" placeholder='enter expense title' sx={{ mb: 2 }} />
         
          <TextField value={formData.amount} fullWidth onChange={(e) => setFormData({ ...formData, amount: e.target.value })} type="number" label="enter expense amount" placeholder='enter expense amount' sx={{ mb: 2 }} />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel id="demo-simple-select-label">select expense category</InputLabel>
           
            <Select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              //value={age}
              label="select expense category"
            // onChange={handleChange} 
            >
              <MenuItem value={"transport"}>Transport</MenuItem>
              <MenuItem value={"food"}>food</MenuItem>
              <MenuItem value={"other"}>other</MenuItem>
            </Select>
          </FormControl>
          <Button onClick={handleSubmit} sx={{ mb: 1 }} variant="contained" fullWidth
          loading={isLoading}
          >submit</Button>
          <Button component={Link} to={"/"} sx={{ mb: 1 }} variant="outlined" color="secondary" fullWidth>view details</Button>
        </Paper>
      </Box>
    </Box>
  )
}

