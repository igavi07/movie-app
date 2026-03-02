import { createSlice } from "@reduxjs/toolkit";

const peopleSlice = createSlice({
  name: "people",
  initialState: {
    people: [],
    peopleHasMore: true,
  },
  reducers: {
    setPeopleData: (state, action) => {
      const newData = action.payload;

      // Filter out existing items based on a unique 'id'
      const filteredData = newData.filter(
        (item) =>
          !state.people.some((existingItem) => existingItem.id === item.id)
      );

      // Append the filtered data to the existing state
      state.people = [...state.people, ...filteredData];
    },
    clearPeopleData: (state) => {
      state.people = [];
    },
    setPeopleHasMore: (state, action) => {
      state.peopleHasMore = action.payload;
    },
  },
});

export const { setPeopleData, clearPeopleData, setPeopleHasMore } =
  peopleSlice.actions;
export default peopleSlice.reducer;
