"use client";

import { TextField } from "@mui/material";

export interface SearchBoxProps {
  query: string;
  setQuery: (value: string) => void;
  handleSearch: () => void;
}

export default function SearchBox({ query, setQuery, handleSearch }: SearchBoxProps) {
  return (
    <div className="mb-6 px-4 flex justify-between gap-4">
      <TextField
        label="Search posts"
        variant="outlined"
        fullWidth
        value={query}
        onChange={(e) => {
          if(e.target.value === "") {
            handleSearch()
          }
          setQuery(e.target.value)
        }}
        className="bg-white"
      />
    </div>
  );
}
