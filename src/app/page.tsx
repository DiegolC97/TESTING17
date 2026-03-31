import { prisma } from '@/lib/prisma';
import { PostWithAuthor } from '@/types';

async function getPosts(): Promise<PostWithAuthor[]> {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      include: { author: true },
      orderBy: { createdAt: 'desc' },
    });
    return posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <div className="max-w-4xl mx-auto">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">TEST2</h1>
        <p className="text-lg text-gray-600">
          A Next.js application with TypeScript and PostgreSQL
        </p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Recent Posts
        </h2>
        
        {posts.length > 0 ? (
          <div className="grid gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-md p-6 border border-gray-200"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {post.title}
                </h3>
                {post.content && (
                  <p className="text-gray-600 mb-4">{post.content}</p>
                )}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>By {post.author.name || post.author.email}</span>
                  <time dateTime={post.createdAt.toISOString()}>
                    {post.createdAt.toLocaleDateString()}
                  </time>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No posts found.</p>
            <p className="text-gray-400 mt-2">
              Make sure your database is set up and seeded.
            </p>
          </div>
        )}
      </section>

      <footer className="text-center text-gray-500 mt-12">
        <p>&copy; 2024 TEST2. Built with Next.js, TypeScript, and PostgreSQL.</p>
      </footer>
    </div>
  );
}