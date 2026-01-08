import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX, Instagram, ExternalLink, Heart, MessageCircle } from 'lucide-react';

// UGC Video Success Stories with CarPlayKit branding
export function UGCVideoStories() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const videos = [
    {
      id: 1,
      thumbnail: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
      title: 'Tesla Model 3 Owner Review',
      author: 'Michael Chen',
      location: 'San Francisco, CA',
      duration: '0:45',
      views: '12.5K',
      likes: '1.2K',
      quote: '"Setup took literally 30 seconds. Game changer for my daily commute!"',
      verified: true
    },
    {
      id: 2,
      thumbnail: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      title: 'BMW X5 Installation Guide',
      author: 'Sarah Johnson',
      location: 'Austin, TX',
      duration: '1:12',
      views: '8.3K',
      likes: '892',
      quote: '"No more cables cluttering my car. Works flawlessly with my iPhone!"',
      verified: true
    },
    {
      id: 3,
      thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      title: 'Mercedes C-Class Wireless Setup',
      author: 'David Martinez',
      location: 'Miami, FL',
      duration: '0:58',
      views: '15.7K',
      likes: '1.8K',
      quote: '"Best car upgrade I\'ve made this year. Netflix streaming is incredible!"',
      verified: true
    },
    {
      id: 4,
      thumbnail: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
      title: 'Honda Accord Real-World Test',
      author: 'Emily Rodriguez',
      location: 'Chicago, IL',
      duration: '1:25',
      views: '10.2K',
      likes: '1.1K',
      quote: '"My kids love watching YouTube on long trips. Connection is rock solid!"',
      verified: true
    },
    {
      id: 5,
      thumbnail: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80',
      title: 'Ford F-150 Truck Setup',
      author: 'James Wilson',
      location: 'Dallas, TX',
      duration: '0:52',
      views: '9.8K',
      likes: '956',
      quote: '"Works perfectly with my work truck. No lag, instant connection!"',
      verified: true
    },
    {
      id: 6,
      thumbnail: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
      title: 'Audi A4 Premium Experience',
      author: 'Lisa Anderson',
      location: 'Seattle, WA',
      duration: '1:05',
      views: '11.4K',
      likes: '1.3K',
      quote: '"The audio quality is amazing. Feels like a factory wireless system!"',
      verified: true
    }
  ];

  const currentVideoData = videos[currentVideo];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full px-6 py-3 mb-6">
            <Play className="w-5 h-5 text-primary" />
            <span className="text-sm font-bold text-white uppercase tracking-wider">Real Customer Stories</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            See It In <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary">Action</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Watch real customers share their experience with CarPlayKit. Authentic reviews, unfiltered reactions.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Main Video Player */}
            <div className="relative group">
              <Card className="overflow-hidden bg-slate-800/50 border-2 border-primary/30 backdrop-blur-xl">
                <div className="relative aspect-video bg-slate-900">
                  <img 
                    src={currentVideoData.thumbnail} 
                    alt={currentVideoData.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Play overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-all">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-20 h-20 rounded-full bg-primary/90 hover:bg-primary flex items-center justify-center transform hover:scale-110 transition-all shadow-2xl"
                    >
                      {isPlaying ? (
                        <Pause className="w-10 h-10 text-white" />
                      ) : (
                        <Play className="w-10 h-10 text-white ml-1" />
                      )}
                    </button>
                  </div>

                  {/* Video controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-white font-semibold">{currentVideoData.duration}</span>
                        <span className="text-slate-300 text-sm">{currentVideoData.views} views</span>
                      </div>
                      <button
                        onClick={() => setIsMuted(!isMuted)}
                        className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5 text-white" />
                        ) : (
                          <Volume2 className="w-5 h-5 text-white" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Verified badge */}
                  {currentVideoData.verified && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      ✓ Verified Purchase
                    </div>
                  )}
                </div>

                {/* Video info */}
                <div className="p-6 bg-slate-800/80 backdrop-blur">
                  <h3 className="text-2xl font-bold text-white mb-2">{currentVideoData.title}</h3>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                      {currentVideoData.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white font-semibold">{currentVideoData.author}</div>
                      <div className="text-slate-400 text-sm">{currentVideoData.location}</div>
                    </div>
                  </div>
                  <blockquote className="text-lg text-slate-300 italic border-l-4 border-primary pl-4">
                    {currentVideoData.quote}
                  </blockquote>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Heart className="w-5 h-5" />
                      <span>{currentVideoData.likes}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <MessageCircle className="w-5 h-5" />
                      <span>128</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-2 gap-4">
              {videos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => setCurrentVideo(index)}
                  className={`relative aspect-video rounded-xl overflow-hidden transition-all ${
                    currentVideo === index
                      ? 'ring-4 ring-primary scale-105'
                      : 'hover:scale-105 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="text-white text-sm font-semibold line-clamp-2">{video.title}</div>
                    <div className="text-slate-300 text-xs mt-1">{video.views} views</div>
                  </div>
                  <div className="absolute top-2 right-2 bg-black/60 text-white px-2 py-1 rounded text-xs">
                    {video.duration}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-12 grid grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-slate-400">Video Views</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">4.9★</div>
              <div className="text-slate-400">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-400 mb-2">98%</div>
              <div className="text-slate-400">Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">2.8K</div>
              <div className="text-slate-400">Video Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Instagram Feed Integration
export function InstagramFeed() {
  const [hoveredPost, setHoveredPost] = useState<number | null>(null);

  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&q=80',
      likes: 1243,
      comments: 89,
      caption: 'Wireless freedom for your daily drive 🚗✨ #CarPlayKit #WirelessCarPlay'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&q=80',
      likes: 2156,
      comments: 142,
      caption: 'Setup in 30 seconds. No cables, no hassle 🔌⚡ #TechUpgrade'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80',
      likes: 1876,
      comments: 95,
      caption: 'Stream Netflix on the go 🎬 Perfect for road trips! #CarEntertainment'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=800&q=80',
      likes: 3421,
      comments: 203,
      caption: 'Compatible with 98% of cars after 2016 ✅ #UniversalFit'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80',
      likes: 1654,
      comments: 78,
      caption: 'Premium audio quality meets wireless convenience 🎵 #AudioUpgrade'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80',
      likes: 2987,
      comments: 167,
      caption: 'Join 50,000+ happy drivers worldwide 🌍 #CarPlayCommunity'
    },
    {
      id: 7,
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
      likes: 1432,
      comments: 92,
      caption: 'Tesla approved ⚡ Works flawlessly with all models #TeslaLife'
    },
    {
      id: 8,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
      likes: 2234,
      comments: 134,
      caption: 'Family road trips just got better 👨‍👩‍👧‍👦 #FamilyTime'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-purple-100 border border-pink-200 rounded-full px-6 py-3 mb-6">
            <Instagram className="w-5 h-5 text-pink-600" />
            <span className="text-sm font-bold text-pink-700 uppercase tracking-wider">Follow Our Journey</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Join Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600">Community</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Follow <a href="https://instagram.com/arhimed" target="_blank" rel="noopener noreferrer" className="text-pink-600 font-bold hover:underline">@arhimed</a> for daily updates, customer stories, and exclusive deals.
          </p>
          <Button 
            className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
            onClick={() => window.open('https://instagram.com/arhimed', '_blank')}
          >
            <Instagram className="w-5 h-5 mr-2" />
            Follow @arhimed
            <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {instagramPosts.map((post, index) => (
            <div
              key={post.id}
              className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
              onMouseEnter={() => setHoveredPost(index)}
              onMouseLeave={() => setHoveredPost(null)}
              onClick={() => window.open('https://instagram.com/arhimed', '_blank')}
            >
              <img 
                src={post.image} 
                alt={`Instagram post ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              
              {/* Hover overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${
                hoveredPost === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                  <div className="flex items-center gap-6 mb-4">
                    <div className="flex items-center gap-2">
                      <Heart className="w-6 h-6 fill-white" />
                      <span className="font-bold">{post.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-6 h-6 fill-white" />
                      <span className="font-bold">{post.comments}</span>
                    </div>
                  </div>
                  <p className="text-sm text-center line-clamp-3">{post.caption}</p>
                </div>
              </div>

              {/* Instagram icon badge */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Instagram className="w-4 h-4 text-white" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            Tag us in your photos with <span className="font-bold text-pink-600">#CarPlayKit</span> for a chance to be featured!
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
            <span>✓ Daily giveaways</span>
            <span>✓ Exclusive discounts</span>
            <span>✓ Behind-the-scenes content</span>
          </div>
        </div>
      </div>
    </section>
  );
}
