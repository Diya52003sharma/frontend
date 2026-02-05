import { Routes, Route } from "react-router-dom";
import React from "react";
import {AddFood} from "./Pages/Food/addFood";
import { Getall } from "./Pages/Food/Getall";
import Update from "./Pages/Food/Update";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AddFood />} />
      <Route path="/all" element={<Getall />} />
      <Route path="/update/:id" element={<Update />} />
    </Routes>
  );
}
