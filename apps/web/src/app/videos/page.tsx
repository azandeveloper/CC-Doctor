import Link from 'next/link';
import { Video, Clock, Eye, Heart } from 'lucide-react';

export default function VideosPage() {
  // Mock data for demonstration
  const sampleVideos = [
    {
      id: '1',
      title: 'Welcome to Buzzly',
      description: 'A quick introduction to our amazing video platform',
      thumbnailUrl: '/api/placeholder/320/180',
      duration: '2:00',
      viewCount: 1234,
      likeCount: 89,
      creator: {
        username: 'admin',
        displayName: 'Administrator',
      },
      createdAt: '2024-01-01',
    },
    {
      id: '2',
      title: 'How to Upload Videos',
      description: 'Learn how to upload and share your videos on Buzzly',
      thumbnailUrl: '/api/placeholder/320/180',
      duration: '5:00',
      viewCount: 856,
      likeCount: 45,
      creator: {
        username: 'creator1',
        displayName: 'Creative Creator',
      },
      createdAt: '2024-01-02',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Videos</h1>
        <Link
          href="/upload"
          className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 flex items-center gap-2"
        >
          <Video className="w-4 h-4" />
          Upload Video
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sampleVideos.map((video) => (
          <Link
            key={video.id}
            href={`/videos/${video.id}`}
            className="group block bg-card rounded-lg border overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="relative aspect-video bg-muted">
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary">
                {video.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {video.description}
              </p>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                <span className="font-medium">{video.creator.displayName}</span>
                <span>{video.createdAt}</span>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{video.viewCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{video.likeCount}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {sampleVideos.length === 0 && (
        <div className="text-center py-12">
          <Video className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No videos yet</h3>
          <p className="text-muted-foreground mb-4">
            Be the first to share a video on Buzzly!
          </p>
          <Link
            href="/upload"
            className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Upload Your First Video
          </Link>
        </div>
      )}
    </div>
  );
}
