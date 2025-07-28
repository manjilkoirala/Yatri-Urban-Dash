import { AllowDenyPolicy } from "@/interfaces/policies";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AccessState {
  rules: AllowDenyPolicy | null;
}

const initialState: AccessState = {
  rules: null,
};

const accessSlice = createSlice({
  name: "access",
  initialState,
  reducers: {
    setAccessRules(state, action: PayloadAction<AllowDenyPolicy>) {
      state.rules = action.payload;
    },
    clearAccessRules(state) {
      state.rules = null;
    },
  },
});

export const { setAccessRules, clearAccessRules } = accessSlice.actions;
export default accessSlice.reducer;
