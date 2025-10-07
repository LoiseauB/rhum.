import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ConfigStateType = {
  categories: { id: number; label: string }[];
};

const initialState: ConfigStateType = {
  categories: [],
};

const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    setConfig(state, action: PayloadAction<ConfigStateType>) {
      state.categories = action.payload.categories;
    },
  },
});

export const { setConfig } = configSlice.actions;
export default configSlice.reducer;
