import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { SEO } from '../components/SEO';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  createdAt: string;
}

export function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch posts:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-white py-24 sm:py-32 min-h-screen">
      <SEO 
        title="Blog & News | Spoorthy Preschool"
        description="Stay updated with our recent activities, success stories, and upcoming events at Spoorthy Preschool."
      />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-green-800 sm:text-5xl">Latest News & Fun Updates</h1>
          <p className="mt-4 text-xl leading-8 text-green-700 font-medium">
            Stay updated with our recent activities, success stories, and upcoming events.
          </p>
        </div>

        {loading ? (
          <div className="mt-16 flex justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
          </div>
        ) : (
          <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="flex max-w-xl flex-col items-start justify-between bg-yellow-50 p-6 rounded-3xl border-4 border-yellow-100 shadow-md hover:shadow-xl transition-shadow">
                <div className="relative w-full">
                  <img
                    src={post.imageUrl || `https://picsum.photos/seed/${post.id}/800/600`}
                    alt={post.title}
                    className="aspect-[16/9] w-full rounded-2xl bg-slate-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2] border-4 border-white shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="max-w-xl">
                  <div className="mt-8 flex items-center gap-x-4 text-xs font-bold">
                    <time dateTime={post.createdAt} className="text-green-700">
                      {format(new Date(post.createdAt), 'MMM d, yyyy')}
                    </time>
                    <span className="relative z-10 rounded-full bg-green-100 px-3 py-1.5 font-bold text-green-800">
                      Update
                    </span>
                  </div>
                  <div className="group relative">
                    <h2 className="mt-3 text-2xl font-extrabold leading-7 text-green-900 group-hover:text-green-700">
                      <a href="#">
                        <span className="absolute inset-0" />
                        {post.title}
                      </a>
                    </h2>
                    <p className="mt-5 line-clamp-3 text-base leading-6 text-slate-600 font-medium">{post.excerpt}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
