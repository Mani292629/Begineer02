import { useState, useEffect } from "react";
import ConceptBadge from "../components/common/ConceptBadge";
import PostCard from "../components/common/PostCard";
import Button from "../components/ui/Button";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

const Posts = () => {
  // Concept #4: Loading & Error States
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Concept #1: Basic API GET Call
  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=9");
      if (!response.ok) throw new Error("Failed to fetch posts");
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="max-w-[1000px] mx-auto px-8 pb-20">
      <header className="pt-24 pb-16 text-center">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-3">
            <ConceptBadge concept="state" label="Async State" />
            <ConceptBadge concept="setup" label="API Fetch" />
            <ConceptBadge concept="render" label="Conditional UI" />
          </div>
        </div>
        <h1 className="bg-gradient-to-r from-white to-[#94a3b8] bg-clip-text text-transparent mb-4 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">Global Posts</h1>
        <p className="text-[#94a3b8] max-w-[600px] mx-auto text-lg">
          Demonstrating API calls, loading indicators, and error handling.
        </p>
      </header>

      <section className="mb-16">
        {/* Concept #4: Loading State */}
        {isLoading && (
          <div className="py-24 px-6 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-3xl text-white shadow-lg animate-spin mb-8">↻</div>
            <h3 className="text-2xl font-bold text-white mb-2">Fetching data...</h3>
            <p className="text-[#94a3b8]">Connecting to JSONPlaceholder API.</p>
          </div>
        )}

        {/* Concept #4: Error State */}
        {error && (
          <div className="py-16 px-6 text-center flex flex-col items-center border border-red-500/20 rounded-3xl bg-red-500/5">
            <div className="text-5xl mb-6">⚠️</div>
            <h3 className="text-2xl font-bold text-red-400 mb-2">Error</h3>
            <p className="text-[#94a3b8] mb-8 max-w-md">{error}</p>
            <Button label="Try Again" onClick={fetchPosts} variant="primary" />
          </div>
        )}

        {/* Concept #7: List Rendering */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                title={post.title}
                body={post.body}
                userId={post.userId}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Posts;
