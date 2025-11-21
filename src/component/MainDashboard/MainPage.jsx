import React from "react";
import Main from "./Main";
import ProductListing from "./ProductListing";
import ProductListing2 from "./ProductListining2";

const MainPage = () => {
  return (
    <div className="min-w-[320px] w-full">
      <section id="home" className="w-full">
        <Main />
      </section>
      <section id="pricing" className="w-full">
        <ProductListing />
      </section>
      <section id="pricing2" className="w-full">
        <ProductListing2 />
      </section>
    </div>
  );
};

export default MainPage;
