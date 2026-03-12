import DateReserve from "@/components/DateReserve";
import { TextField, Select, MenuItem, Button, FormControl } from "@mui/material";

export default function Booking() {
  return (
    <main className="flex flex-col items-center mt-10 space-y-6">

      <div className="text-3xl font-bold">
        Venue Booking
      </div>

      <div className="flex flex-col w-[420px]">

        <TextField
          variant="standard"
          name="Name-Lastname"
          label="Name-Lastname"
          margin="normal"
        />

        <TextField
          variant="standard"
          name="Contact-Number"
          label="Contact-Number"
          margin="normal"
        />

        <FormControl variant="standard" sx={{ mt: 3 }}>
          <Select id="venue" defaultValue="Bloom">
            <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
            <MenuItem value="Spark">Spark Space</MenuItem>
            <MenuItem value="GrandTable">The Grand Table</MenuItem>
          </Select>
        </FormControl>

        <DateReserve />

        <Button variant="contained" name="Book Venue" sx={{ mt: 4 }}>
          Book Venue
        </Button>

      </div>

    </main>
  );
}