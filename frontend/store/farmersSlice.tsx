import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getFarmers, toApiError } from "@/lib/api";
import type { FarmerQuery } from "@/lib/api";
import type { PagedResult } from "@/types/common";
import type { Farmer } from "@/types/farmer";

// Çiftçi bölümünün stateinin şekli.
interface FarmersState {
  items: Farmer[];
  totalCount: number;
  page: number;
  pageSize: number;
  search: string;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: FarmersState = {
  items: [],
  totalCount: 0,
  page: 1,
  pageSize: 10,
  search: "",
  status: "idle",
  error: null,
};

// Çiftçi listesini APIdan getirir. Hata olursa kullanıcıya gösterilecek mesajı hata olarak döndürür. 
export const fetchFarmers = createAsyncThunk<
  PagedResult<Farmer>,
  FarmerQuery,
  { rejectValue: string }
>("farmers/fetchFarmers", async (query, thunkApi) => {
  try {
    return await getFarmers(query);
  } catch (error) {
    // Hatayı ekranda gösterilecek mesaja çevirip rejected durumuna ilet
    return thunkApi.rejectWithValue(toApiError(error).message);
    
  }
});

const farmersSlice = createSlice({
  name: "farmers",
  initialState,
  reducers: {
    // Arama metnini değiştirir ve ilk sayfaya döner. 
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.page = 1;
      // Yeni bir aramada sonuçlar baştan başlat
    },
    // Sayfa numarasını değiştir 
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
  },
  // Thunk'ın üç durumuna göre state'i güncelle
  extraReducers: (builder) => {
    builder
      .addCase(fetchFarmers.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchFarmers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.totalCount = action.payload.totalCount;
      })
      .addCase(fetchFarmers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? "Çiftçiler yüklenemedi.";
      });
  },
});

export const { setSearch, setPage } = farmersSlice.actions;
export default farmersSlice.reducer;