import { useState, useMemo } from 'react';
import { Search, TrendingUp, Target, BarChart3, Download, Star, CheckCircle, AlertCircle, FileText, Link, Calendar } from 'lucide-react';

// Keyword data
const keywordData = [
  { keyword: "wireless carplay adapter", searchVolume: 52500, difficulty: "Medium", intent: "Commercial", cluster: "Product Category" },
  { keyword: "carlinkit", searchVolume: 35000, difficulty: "Hard", intent: "Brand", cluster: "Brand Specific" },
  { keyword: "motorola ma1", searchVolume: 27500, difficulty: "Medium", intent: "Brand", cluster: "Brand Specific" },
  { keyword: "ottocast", searchVolume: 23400, difficulty: "Hard", intent: "Brand", cluster: "Brand Specific" },
  { keyword: "wireless android auto adapter", searchVolume: 18900, difficulty: "Medium", intent: "Commercial", cluster: "Product Category" },
  { keyword: "how to make carplay wireless", searchVolume: 15600, difficulty: "Easy", intent: "Informational", cluster: "How-To" },
  { keyword: "best wireless carplay adapter", searchVolume: 12800, difficulty: "Medium", intent: "Commercial", cluster: "Comparison" },
  { keyword: "carplay wireless adapter", searchVolume: 11700, difficulty: "Medium", intent: "Commercial", cluster: "Product Category" },
  { keyword: "aawireless", searchVolume: 9800, difficulty: "Hard", intent: "Brand", cluster: "Brand Specific" },
  { keyword: "wireless carplay dongle", searchVolume: 8500, difficulty: "Easy", intent: "Commercial", cluster: "Product Category" },
];

const totalKeywords = 2409;
const totalSearchVolume = 3923811;

// Market data
const marketData = {
  size: "$1.15B",
  growth: "18.1%",
  projectedSize2033: "$4.32B",
  usMarketShare: "38%"
};

const priceSegments = [
  { name: "Budget ($30-$50)", marketShare: "28%", avgMargin: "73%", demand: "High", competition: "High" },
  { name: "Mid-Range ($50-$80)", marketShare: "42%", avgMargin: "76%", demand: "Very High", competition: "Medium" },
  { name: "Premium ($80-$120)", marketShare: "25%", avgMargin: "78%", demand: "Medium", competition: "Low" },
  { name: "AI Box ($150+)", marketShare: "5%", avgMargin: "80%", demand: "Growing", competition: "Very Low" },
];

const competitors = [
  {
    name: "Motorola MA1",
    rating: 4.8,
    reviews: 12500,
    marketShare: "22%",
    priceRange: "$79-$89",
    strengths: ["Official brand trust", "Excellent compatibility", "Stable firmware"],
    weaknesses: ["Higher price point", "Limited features", "Basic design"]
  },
  {
    name: "Carlinkit 5.0",
    rating: 4.6,
    reviews: 8900,
    marketShare: "18%",
    priceRange: "$69-$79",
    strengths: ["Competitive pricing", "Wide compatibility", "Fast connection"],
    weaknesses: ["Customer support issues", "Firmware bugs", "Build quality concerns"]
  },
  {
    name: "Ottocast U2-Air Pro",
    rating: 4.7,
    reviews: 7200,
    marketShare: "15%",
    priceRange: "$89-$99",
    strengths: ["Premium features", "AI integration", "Regular updates"],
    weaknesses: ["Higher price", "Occasional connectivity issues", "Complex setup"]
  },
];

type Tab = 'keywords' | 'market' | 'competitors' | 'strategy';

export default function Research() {
  const [activeTab, setActiveTab] = useState<Tab>('keywords');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIntent, setSelectedIntent] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');

  const filteredKeywords = useMemo(() => {
    return keywordData.filter(kw => {
      const matchesSearch = kw.keyword.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIntent = selectedIntent === 'All' || kw.intent === selectedIntent;
      const matchesDifficulty = selectedDifficulty === 'All' || kw.difficulty === selectedDifficulty;
      return matchesSearch && matchesIntent && matchesDifficulty;
    });
  }, [searchTerm, selectedIntent, selectedDifficulty]);

  const tabs = [
    { id: 'keywords' as Tab, label: 'Keyword Explorer', icon: Search },
    { id: 'market' as Tab, label: 'Market Analysis', icon: TrendingUp },
    { id: 'competitors' as Tab, label: 'Competitor Intel', icon: Target },
    { id: 'strategy' as Tab, label: 'SEO Strategy', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                CarPlay Market Research Portal
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Comprehensive keyword analysis & market intelligence
              </p>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{totalKeywords.toLocaleString()}</div>
                <div className="text-slate-600">Keywords</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{(totalSearchVolume / 1000000).toFixed(1)}M</div>
                <div className="text-slate-600">Search Volume</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{marketData.size}</div>
                <div className="text-slate-600">Market Size</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-slate-200">
        <div className="container">
          <nav className="flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm
                    ${activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="container py-8">
        {activeTab === 'keywords' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Total Keywords</p>
                    <p className="text-2xl font-bold text-slate-900">{totalKeywords.toLocaleString()}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-blue-500" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Total Search Volume</p>
                    <p className="text-2xl font-bold text-slate-900">{(totalSearchVolume / 1000000).toFixed(1)}M</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-500" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Avg. Difficulty</p>
                    <p className="text-2xl font-bold text-slate-900">Medium</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-yellow-500" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Clusters</p>
                    <p className="text-2xl font-bold text-slate-900">13</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-purple-500" />
                </div>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="flex-1 min-w-[200px]">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Intent</label>
                    <select
                      value={selectedIntent}
                      onChange={(e) => setSelectedIntent(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {['All', 'Commercial', 'Informational', 'Brand', 'Comparison'].map(intent => (
                        <option key={intent} value={intent}>{intent}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex-1 min-w-[200px]">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Difficulty</label>
                    <select
                      value={selectedDifficulty}
                      onChange={(e) => setSelectedDifficulty(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
                        <option key={diff} value={diff}>{diff}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Export CSV
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">
                  Showing {filteredKeywords.length} keywords
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Keyword</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Search Volume</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Difficulty</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Intent</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Cluster</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {filteredKeywords.map((kw, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{kw.keyword}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{kw.searchVolume.toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            kw.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                            kw.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {kw.difficulty}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{kw.intent}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{kw.cluster}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'market' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm font-medium text-slate-600">Current Market Size</p>
                <p className="text-2xl font-bold text-slate-900">{marketData.size}</p>
                <p className="text-xs text-slate-500 mt-1">2024</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm font-medium text-slate-600">Growth Rate (CAGR)</p>
                <p className="text-2xl font-bold text-slate-900">{marketData.growth}</p>
                <p className="text-xs text-slate-500 mt-1">2024-2033</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm font-medium text-slate-600">Projected 2033</p>
                <p className="text-2xl font-bold text-slate-900">{marketData.projectedSize2033}</p>
                <p className="text-xs text-slate-500 mt-1">+275% growth</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-sm font-medium text-slate-600">US Market Share</p>
                <p className="text-2xl font-bold text-slate-900">{marketData.usMarketShare}</p>
                <p className="text-xs text-slate-500 mt-1">Largest market</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Price Segment Analysis</h3>
              <div className="space-y-4">
                {priceSegments.map((segment, idx) => (
                  <div key={idx} className="border-l-4 border-blue-500 pl-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-slate-900">{segment.name}</h4>
                      <span className="text-sm font-medium text-slate-600">{segment.marketShare}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-sm">
                      <div>
                        <span className="text-slate-500">Margin:</span>
                        <span className="ml-1 font-medium text-green-600">{segment.avgMargin}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Demand:</span>
                        <span className="ml-1 font-medium">{segment.demand}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Competition:</span>
                        <span className="ml-1 font-medium">{segment.competition}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'competitors' && (
          <div className="space-y-6">
            {competitors.map((competitor, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{competitor.name}</h3>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1 text-yellow-300">
                          <Star className="w-5 h-5 fill-current" />
                          <span className="font-semibold">{competitor.rating}</span>
                          <span className="text-white/80 text-sm">({competitor.reviews.toLocaleString()} reviews)</span>
                        </div>
                        <div className="text-white/90 text-sm">
                          Market Share: <span className="font-bold">{competitor.marketShare}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white/80 text-sm">Price</div>
                      <div className="text-2xl font-bold text-white">{competitor.priceRange}</div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <h4 className="font-semibold text-slate-900">Strengths</h4>
                      </div>
                      <ul className="space-y-2">
                        {competitor.strengths.map((strength, sidx) => (
                          <li key={sidx} className="flex items-start gap-2 text-sm text-slate-700">
                            <span className="text-green-600 font-bold mt-0.5">✓</span>
                            <span>{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <AlertCircle className="w-5 h-5 text-red-600" />
                        <h4 className="font-semibold text-slate-900">Weaknesses</h4>
                      </div>
                      <ul className="space-y-2">
                        {competitor.weaknesses.map((weakness, widx) => (
                          <li key={widx} className="flex items-start gap-2 text-sm text-slate-700">
                            <span className="text-red-600 font-bold mt-0.5">✗</span>
                            <span>{weakness}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'strategy' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Complete SEO Strategy</h2>
              <p className="text-slate-600">
                6-month roadmap to achieve 8-12% conversion rate and capture top rankings for 2,409 keywords.
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-600" />
                Target KPIs (6-Month Goals)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm text-slate-600 mb-1">Organic Traffic</div>
                  <div className="text-2xl font-bold text-slate-900">50K+</div>
                  <div className="text-xs text-slate-500">monthly visitors</div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm text-slate-600 mb-1">Conversion Rate</div>
                  <div className="text-2xl font-bold text-slate-900">8-12%</div>
                  <div className="text-xs text-slate-500">vs 2-3% industry avg</div>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="text-sm text-slate-600 mb-1">Top 3 Rankings</div>
                  <div className="text-2xl font-bold text-slate-900">150+</div>
                  <div className="text-xs text-slate-500">high-value keywords</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="container py-6">
          <p className="text-center text-sm text-slate-600">
            Market Research Data • Updated December 2025 • USA Market Focus
          </p>
        </div>
      </footer>
    </div>
  );
}
