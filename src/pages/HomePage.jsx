import React, { useEffect, useState } from "react";
import NewsItem from "../components/news/NewsItem";
import api from "../utills/api";

export default function HomePage() {
  const [items, setItems] = useState([]);

const fetchNews = async () => {
  try {
    const res = await api.get("/feed?limit=50");

    if (res.data.items.length) {
      setItems(res.data.items);
    }
  } catch (e) {
    console.log(e);
  }
};
  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur">
        <h1 className="text-xl font-bold tracking-tight">Lent</h1>
      </header>

      <div className="flex flex-col divide-y divide-slate-200">
         
          {items.map((item, index)=><NewsItem key={index} data={item} onLiked={() =>fetchNews()} />)}
        
      </div>
    </>
  );
}
