import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Suspense } from "react";
import { About } from "@/pages/about";
import { Shop } from "@/pages/shop";
import { Home } from "@/pages/home";

export const App = () => {
  return (
    <>
      <BrowserRouter>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/shop" element={<Shop />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
};
