import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  Clock, 
  User, 
  Share2, 
  Bookmark,
  TrendingUp,
  Newspaper,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { NewsItem, Category } from './types';

// Mock Data in Bengali
const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'বাংলাদেশে প্রযুক্তির বিপ্লব: স্মার্ট সিটি গড়ার পথে দেশ',
    excerpt: 'সরকার দেশজুড়ে স্মার্ট সিটি প্রকল্প বাস্তবায়নের কাজ শুরু করেছে। এতে নাগরিক সুযোগ-সুবিধা আরও উন্নত হবে।',
    content: 'বাংলাদেশে প্রযুক্তির বিপ্লব ঘটছে। সরকার দেশজুড়ে স্মার্ট সিটি প্রকল্প বাস্তবায়নের কাজ শুরু করেছে। এতে নাগরিক সুযোগ-সুবিধা আরও উন্নত হবে। ডিজিটাল বাংলাদেশ থেকে স্মার্ট বাংলাদেশে রূপান্তরের এই যাত্রায় তথ্যপ্রযুক্তি খাত সবচেয়ে বড় ভূমিকা পালন করছে।',
    category: 'প্রযুক্তি',
    author: 'নিজস্ব প্রতিবেদক',
    date: '২৫ মার্চ ২০২৬',
    imageUrl: 'https://picsum.photos/seed/tech1/800/600',
    isFeatured: true
  },
  {
    id: '2',
    title: 'বিশ্বকাপ বাছাইপর্ব: জয়ের ধারা অব্যাহত রাখতে চায় বাংলাদেশ',
    excerpt: 'আগামীকালের ম্যাচে শক্তিশালী প্রতিপক্ষের মুখোমুখি হবে লাল-সবুজের দল। জয়ের ব্যাপারে আশাবাদী কোচ।',
    content: 'বিশ্বকাপ বাছাইপর্বে জয়ের ধারা অব্যাহত রাখতে চায় বাংলাদেশ। আগামীকালের ম্যাচে শক্তিশালী প্রতিপক্ষের মুখোমুখি হবে লাল-সবুজের দল। জয়ের ব্যাপারে আশাবাদী কোচ। খেলোয়াড়রা কঠোর অনুশীলন করছেন এবং তারা মাঠে নিজেদের সেরাটা দিতে প্রস্তুত।',
    category: 'খেলাধুলা',
    author: 'ক্রীড়া প্রতিবেদক',
    date: '২৪ মার্চ ২০২৬',
    imageUrl: 'https://picsum.photos/seed/sports1/800/600'
  },
  {
    id: '3',
    title: 'আন্তর্জাতিক বাজারে তেলের দাম কমেছে, প্রভাব পড়বে স্থানীয় বাজারে?',
    excerpt: 'বিশ্ববাজারে অপরিশোধিত তেলের দাম কমার ফলে স্থানীয় বাজারেও এর ইতিবাচক প্রভাবের আশা করা হচ্ছে।',
    content: 'আন্তর্জাতিক বাজারে তেলের দাম কমেছে। বিশ্ববাজারে অপরিশোধিত তেলের দাম কমার ফলে স্থানীয় বাজারেও এর ইতিবাচক প্রভাবের আশা করা হচ্ছে। বিশেষজ্ঞরা মনে করছেন, এতে পরিবহন খরচ কমবে এবং নিত্যপ্রয়োজনীয় পণ্যের দামও স্থিতিশীল থাকবে।',
    category: 'অর্থনীতি',
    author: 'অর্থনীতি প্রতিবেদক',
    date: '২৪ মার্চ ২০২৬',
    imageUrl: 'https://picsum.photos/seed/economy1/800/600'
  },
  {
    id: '4',
    title: 'নতুন সিনেমার শুটিং শুরু করলেন জনপ্রিয় অভিনেত্রী',
    excerpt: 'দীর্ঘ বিরতির পর ক্যামেরার সামনে ফিরলেন তিনি। ভক্তদের মধ্যে ব্যাপক উত্তেজনা দেখা দিয়েছে।',
    content: 'নতুন সিনেমার শুটিং শুরু করলেন জনপ্রিয় অভিনেত্রী। দীর্ঘ বিরতির পর ক্যামেরার সামনে ফিরলেন তিনি। ভক্তদের মধ্যে ব্যাপক উত্তেজনা দেখা দিয়েছে। সিনেমাটি পরিচালনা করছেন একজন জাতীয় পুরস্কার বিজয়ী পরিচালক।',
    category: 'বিনোদন',
    author: 'বিনোদন ডেস্ক',
    date: '২৩ মার্চ ২০২৬',
    imageUrl: 'https://picsum.photos/seed/movie1/800/600'
  },
  {
    id: '5',
    title: 'জলবায়ু পরিবর্তন মোকাবিলায় বিশ্ব নেতাদের নতুন অঙ্গীকার',
    excerpt: 'জাতিসংঘের জলবায়ু সম্মেলনে কার্বন নিঃসরণ কমানোর বিষয়ে একমত হয়েছেন বিশ্ব নেতারা।',
    content: 'জলবায়ু পরিবর্তন মোকাবিলায় বিশ্ব নেতাদের নতুন অঙ্গীকার। জাতিসংঘের জলবায়ু সম্মেলনে কার্বন নিঃসরণ কমানোর বিষয়ে একমত হয়েছেন বিশ্ব নেতারা। উন্নত দেশগুলো উন্নয়নশীল দেশগুলোকে আর্থিক সহায়তা প্রদানের প্রতিশ্রুতি দিয়েছে।',
    category: 'আন্তর্জাতিক',
    author: 'আন্তর্জাতিক ডেস্ক',
    date: '২৩ মার্চ ২০২৬',
    imageUrl: 'https://picsum.photos/seed/climate1/800/600'
  },
  {
    id: '6',
    title: 'নির্বাচন কমিশন পুনর্গঠন: নতুন কমিশনারদের নাম ঘোষণা',
    excerpt: 'রাষ্ট্রপতির আদেশে নতুন নির্বাচন কমিশন গঠন করা হয়েছে। এতে অভিজ্ঞ ব্যক্তিদের স্থান দেওয়া হয়েছে।',
    content: 'নির্বাচন কমিশন পুনর্গঠন করা হয়েছে। নতুন কমিশনারদের নাম ঘোষণা করা হয়েছে। রাষ্ট্রপতির আদেশে নতুন নির্বাচন কমিশন গঠন করা হয়েছে। এতে অভিজ্ঞ ব্যক্তিদের স্থান দেওয়া হয়েছে। আগামী নির্বাচন সুষ্ঠুভাবে সম্পন্ন করাই হবে তাদের প্রধান চ্যালেঞ্জ।',
    category: 'রাজনীতি',
    author: 'রাজনৈতিক প্রতিবেদক',
    date: '২২ মার্চ ২০২৬',
    imageUrl: 'https://picsum.photos/seed/politics1/800/600'
  }
];

const CATEGORIES: Category[] = ['সব', 'রাজনীতি', 'খেলাধুলা', 'বিনোদন', 'প্রযুক্তি', 'আন্তর্জাতিক', 'অর্থনীতি'];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('সব');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const filteredNews = useMemo(() => {
    return MOCK_NEWS.filter(news => {
      const matchesCategory = selectedCategory === 'সব' || news.category === selectedCategory;
      const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            news.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredNews = MOCK_NEWS.find(news => news.isFeatured);

  return (
    <div className="min-h-screen flex flex-col font-bengali">
      {/* Top Bar */}
      <div className="bg-red-700 text-white py-2 px-4 text-sm overflow-hidden whitespace-nowrap">
        <div className="max-w-7xl mx-auto flex items-center">
          <span className="font-bold bg-white text-red-700 px-2 py-0.5 rounded mr-4">ব্রেকিং নিউজ:</span>
          <motion.div 
            animate={{ x: [1000, -2000] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-12"
          >
            <span>• আন্তর্জাতিক বাজারে তেলের দাম কমেছে</span>
            <span>• বিশ্বকাপ বাছাইপর্বে জয়ের ধারা অব্যাহত রাখতে চায় বাংলাদেশ</span>
            <span>• নতুন নির্বাচন কমিশন গঠন করা হয়েছে</span>
            <span>• জলবায়ু পরিবর্তন মোকাবিলায় বিশ্ব নেতাদের নতুন অঙ্গীকার</span>
          </motion.div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => {
              setSelectedCategory('সব');
              setSearchQuery('');
            }}>
              <div className="bg-red-700 p-2 rounded-lg">
                <Newspaper className="text-white w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold tracking-tighter text-gray-900">
                নিউজ<span className="text-red-700">পোর্টাল</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-red-700",
                    selectedCategory === cat ? "text-red-700 border-b-2 border-red-700" : "text-gray-600"
                  )}
                >
                  {cat}
                </button>
              ))}
            </nav>

            {/* Search & Mobile Menu Toggle */}
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="খুঁজুন..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-red-700 rounded-full transition-all outline-none w-64"
                />
              </div>
              <button 
                className="lg:hidden p-2 text-gray-600"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t overflow-hidden"
            >
              <div className="px-4 py-6 flex flex-col gap-4">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setIsMenuOpen(false);
                    }}
                    className={cn(
                      "text-left text-xl font-medium py-2",
                      selectedCategory === cat ? "text-red-700" : "text-gray-600"
                    )}
                  >
                    {cat}
                  </button>
                ))}
                <div className="relative mt-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="খুঁজুন..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Featured Section */}
        {selectedCategory === 'সব' && !searchQuery && featuredNews && (
          <section className="mb-12">
            <div 
              className="relative rounded-2xl overflow-hidden group cursor-pointer aspect-video md:aspect-[21/9]"
              onClick={() => setSelectedNews(featuredNews)}
            >
              <img 
                src={featuredNews.imageUrl} 
                alt={featuredNews.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-12">
                <span className="bg-red-700 text-white px-3 py-1 rounded-full text-sm font-bold w-fit mb-4">
                  শীর্ষ সংবাদ
                </span>
                <h2 className="text-2xl md:text-5xl font-bold text-white mb-4 leading-tight">
                  {featuredNews.title}
                </h2>
                <p className="text-gray-200 text-lg md:text-xl max-w-3xl mb-6 line-clamp-2">
                  {featuredNews.excerpt}
                </p>
                <div className="flex items-center gap-4 text-gray-300 text-sm md:text-base">
                  <span className="flex items-center gap-1"><User size={18} /> {featuredNews.author}</span>
                  <span className="flex items-center gap-1"><Clock size={18} /> {featuredNews.date}</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* News Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="text-red-700" />
              {selectedCategory === 'সব' ? 'সাম্প্রতিক সংবাদ' : `${selectedCategory} সংবাদ`}
            </h3>
            {filteredNews.length > 0 && (
              <span className="text-gray-500 text-sm">{filteredNews.length} টি সংবাদ পাওয়া গেছে</span>
            )}
          </div>

          {filteredNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredNews.map((news) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={news.id}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col group cursor-pointer"
                  onClick={() => setSelectedNews(news)}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={news.imageUrl} 
                      alt={news.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-red-700 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                      {news.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 text-gray-500 text-xs mb-3">
                      <span className="flex items-center gap-1"><Clock size={14} /> {news.date}</span>
                      <span className="flex items-center gap-1"><User size={14} /> {news.author}</span>
                    </div>
                    <h4 className="text-xl font-bold mb-3 group-hover:text-red-700 transition-colors line-clamp-2">
                      {news.title}
                    </h4>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
                      {news.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <button className="text-red-700 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                        আরও পড়ুন <ArrowRight size={16} />
                      </button>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-red-700">
                          <Bookmark size={18} />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-red-700">
                          <Share2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
              <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h4 className="text-xl font-medium text-gray-500">কোন সংবাদ পাওয়া যায়নি</h4>
              <button 
                onClick={() => {
                  setSelectedCategory('সব');
                  setSearchQuery('');
                }}
                className="mt-4 text-red-700 font-bold hover:underline"
              >
                সব সংবাদ দেখুন
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-red-700 p-2 rounded-lg">
                  <Newspaper className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold">নিউজ<span className="text-red-700">পোর্টাল</span></h2>
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                আমরা প্রতিদিনের সর্বশেষ সংবাদ সবার আগে আপনার কাছে পৌঁছে দিতে প্রতিশ্রুতিবদ্ধ। নিরপেক্ষ এবং বস্তুনিষ্ঠ সাংবাদিকতাই আমাদের মূল লক্ষ্য।
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6 border-l-4 border-red-700 pl-3">বিভাগসমূহ</h4>
              <ul className="grid grid-cols-2 gap-3">
                {CATEGORIES.slice(1).map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => setSelectedCategory(cat)}
                      className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                    >
                      <ChevronRight size={14} className="text-red-700" /> {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6 border-l-4 border-red-700 pl-3">যোগাযোগ</h4>
              <ul className="space-y-4 text-gray-400">
                <li>ঢাকা, বাংলাদেশ</li>
                <li>ইমেইল: info@newsportal.com</li>
                <li>ফোন: +৮৮০ ১২৩৪ ৫৬৭৮৯০</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6 border-l-4 border-red-700 pl-3">নিউজলেটার</h4>
              <p className="text-gray-400 mb-4 text-sm">সর্বশেষ সংবাদের আপডেট পেতে সাবস্ক্রাইব করুন।</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="আপনার ইমেইল" 
                  className="bg-gray-800 border-none rounded-lg px-4 py-2 flex-grow outline-none focus:ring-1 focus:ring-red-700"
                />
                <button className="bg-red-700 px-4 py-2 rounded-lg font-bold hover:bg-red-800 transition-colors">
                  যোগ দিন
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© ২০২৬ নিউজ পোর্টাল। সর্বস্বত্ব সংরক্ষিত।</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">গোপনীয়তা নীতি</a>
              <a href="#" className="hover:text-white transition-colors">ব্যবহারের শর্তাবলী</a>
              <a href="#" className="hover:text-white transition-colors">কুকি নীতি</a>
            </div>
          </div>
        </div>
      </footer>

      {/* News Detail Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-red-700 hover:text-white transition-all z-10"
              >
                <X size={24} />
              </button>

              <div className="aspect-video w-full overflow-hidden">
                <img 
                  src={selectedNews.imageUrl} 
                  alt={selectedNews.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 md:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <span className="bg-red-700 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {selectedNews.category}
                  </span>
                  <div className="flex items-center gap-4 text-gray-500 text-sm">
                    <span className="flex items-center gap-1"><User size={16} /> {selectedNews.author}</span>
                    <span className="flex items-center gap-1"><Clock size={16} /> {selectedNews.date}</span>
                  </div>
                </div>

                <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight text-gray-900">
                  {selectedNews.title}
                </h2>

                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
                  <p className="text-xl font-medium text-gray-900 mb-6 border-l-4 border-red-700 pl-6 py-2 bg-gray-50">
                    {selectedNews.excerpt}
                  </p>
                  <p>{selectedNews.content}</p>
                  <p className="mt-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                </div>

                <div className="flex items-center justify-between py-8 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-gray-900">শেয়ার করুন:</span>
                    <div className="flex gap-2">
                      <button className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors shadow-md">
                        <Share2 size={20} />
                      </button>
                      <button className="p-3 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors shadow-md">
                        <Share2 size={20} />
                      </button>
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-red-700 font-bold hover:underline">
                    <Bookmark size={20} /> সেভ করুন
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
