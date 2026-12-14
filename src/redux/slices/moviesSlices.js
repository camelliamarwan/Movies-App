import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { MOVIES_API_URL } from "../../config/api";

const URL = MOVIES_API_URL;

export const fetchMovies = createAsyncThunk("movies/fetchMovies", async () => {
  const res = await axios.get(URL);
  return res.data;
});

export const deleteMovie = createAsyncThunk("movies/deleteMovie", async (id) => {
  await axios.delete(`${URL}/${id}`);
  return id;
});

export const toggleFavorite = createAsyncThunk(
  "movies/toggleFavorite",
  async (id, thunkAPI) => {
    const state = thunkAPI.getState().movies.movies;
    const movie = state.find((m) => m.id === id);
    const updated = { ...movie, isFavorite: !movie.isFavorite };
    await axios.put(`${URL}/${id}`, updated);
    return updated;
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    movies: [],
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.movies = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.movies = state.movies.filter((m) => m.id !== action.payload);
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        const index = state.movies.findIndex((m) => m.id === action.payload.id);
        if (index !== -1) {
          state.movies[index] = action.payload;
        }
      });
  },
});

export default moviesSlice.reducer;