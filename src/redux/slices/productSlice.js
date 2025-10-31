import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

// action returns promise
export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
    const result = await axios.get("https://dummyjson.com/products");
    // console.log(result.data.products);
    sessionStorage.setItem("allProducts",JSON.stringify(result.data.products));
    return result.data.products;    
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    allproducts: [],
    dummyallproducts: [],
    loading : false,
    errorMsg : ''
  },
  reducers: {
    searchProducts: (state, actionByHeader)=>{
      state.allproducts = state.dummyallproducts.filter(item=>item.title.toLowerCase().includes(actionByHeader.payload.toLowerCase())
      );
    } 
  },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state,apiResult) => {
        state.allproducts = apiResult.payload;
        state.dummyallproducts = apiResult.payload;
        state.loading = false;
        state.errorMsg = '';
    })
    builder.addCase(fetchProducts.pending, (state) => {
        state.allproducts = [];
        state.dummyallproducts = [];
        state.loading = true;
        state.errorMsg = '';
    })  
    builder.addCase(fetchProducts.rejected, (state) => {
        state.allproducts = [];
        state.dummyallproducts = [];
        state.loading = false;
        state.errorMsg = 'API call failed...';
    })
  }
});

export const { searchProducts } = productSlice.actions;
export default productSlice.reducer;


