import { useState, useEffect, useMemo, memo } from 'react';
import type { Post } from '../types';

function DataFetcher() {
  // Tipado correcto del estado con TypeScript
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchPosts() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error('Error al obtener los datos');
        const data: Post[] = await response.json();
        if (isMounted) {
          setPosts(data); // limitamos a 10 para no saturar la vista
        }
      } catch (err) {
        if (isMounted) setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchPosts();

    return () => {
      isMounted = false; // evita actualizar estado si el componente se desmontó
    };
  }, []); // array vacío = solo se ejecuta al montar

  // useMemo evita recalcular esto en cada render si posts no cambia
  const postCountLabel = useMemo(() => `Total Posts: ${posts.length}`, [posts.length]);

  if (loading) return <p className="text-gray-600 dark:text-gray-400 p-4">Cargando datos...</p>;
  if (error) return <p className="text-red-500 dark:text-red-400 p-4">Ocurrió un error: {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-md font-medium mb-4 text-gray-800 dark:text-gray-100">
        {postCountLabel}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm p-4 flex flex-col gap-2 transition-colors duration-300"
          >
            <span className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-wide">
              #{post.id}
            </span>
            <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 capitalize leading-snug">
              {post.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// React.memo: evita re-render si el componente padre se actualiza pero las props no cambian
export default memo(DataFetcher);
