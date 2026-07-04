import { MessageCircle,Heart,Eye,Share2,Bookmark } from 'lucide-react';
import React from 'react'
import {timeAgo} from '../../utills/helper';
import api from "../../utills/api";
export default function NewsItem({ data, onLiked }) {

  const newsLike = async () => {
    const res = await api.post(`/articles/${data.articleId}/like`,
  {liked: !data.isLiked });
    console.log(res);
    if (res.status ===200){ onLiked ()}
  };

  return (
    <article className="cursor-pointer px-4 py-4 transition-colors hover:bg-slate-50">
          <a href="article.html" className="block">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <img
                src="https://www.google.com/s2/favicons?domain=headtopics.com&sz=64"
                alt=""
                className="size-5 rounded-full"
              />
              <span className="font-semibold text-slate-700">@{data.sourceName.toString().toLowerCase()}</span>
              <span>·</span>
              <span>{timeAgo(data.publishedAt)}</span>
            </div>
            <h2 className="mt-2 text-lg leading-snug font-bold">
              {data.titleAz}
            </h2>
            <p className="mt-1 line-clamp-3 text-[15px] leading-relaxed text-slate-600">
            {data.summaryAz}
            </p>
            <img
              src={data.imageUrl}
              alt=""
              loading="lazy"
              className="mt-3 aspect-video w-full rounded-2xl object-cover"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {data.topics.map((topic, index)=>(
              <span 
              key={index}
              className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                #{topic.labelAz}
              </span>
              ))}
            </div>
          </a>
          <div className="mt-3 flex items-center gap-1">
            <button className="action-btn">
              <MessageCircle size={16}/> {data.commentCount}
            </button>
            <button className={`action-btn ${data.isLiked ? "liked" : ""}`} onClick={() => newsLike()}>
               <Heart size={16} /> {data.likeCount}
              </button>
            <span className="action-btn">
              <Eye size={16} /> {data.viewCount}
            </span>
            <button className="action-btn ml-auto">
              <Share2 size={16}/>
            </button>
            <button className="action-btn">
              <Bookmark size={16} />
            </button>
          </div>
        </article>
  );
  
}
