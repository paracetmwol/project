import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Smile, Meh, Frown, Zap, AlertCircle, Trash2, Pin, Hash, Filter, Type, HelpCircle, Download, Search, SortDesc, Heart } from 'lucide-react';
import { JournalEntry, UserStats } from '../types';
import { saveJournalEntries, loadJournalEntries, saveUserStats, updateAchievements } from '../utils/storage';
import { parseFormattedText, getFormattingHelp } from '../utils/textFormatter';
import { generateJournalPDF } from '../utils/pdfGenerator';

interface JournalProps {
  userStats: UserStats;
  onStatsUpdate: (stats: UserStats) => void;
}

export const Journal: React.FC<JournalProps> = ({ userStats, onStatsUpdate }) => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [newMood, setNewMood] = useState<JournalEntry['mood']>('neutral');
  const [filterTag, setFilterTag] = useState<string>('');
  const [showFormattingHelp, setShowFormattingHelp] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'mood' | 'title'>('date');

  useEffect(() => {
    setEntries(loadJournalEntries());
  }, []);

  useEffect(() => {
    saveJournalEntries(entries);
  }, [entries]);

  const parseTags = (tagString: string): string[] => {
    return tagString
      .split(/[,\s]+/)
      .map(tag => tag.replace(/^#/, '').trim())
      .filter(tag => tag.length > 0);
  };

  const addEntry = () => {
    if (newTitle.trim() && newContent.trim()) {
      const entry: JournalEntry = {
        id: Date.now().toString(),
        title: newTitle.trim(),
        content: newContent.trim(),
        mood: newMood,
        createdAt: new Date(),
        pinned: false,
        tags: parseTags(newTags),
        formattedContent: parseFormattedText(newContent.trim()),
      };
      
      setEntries([entry, ...entries]);
      
      // Update stats
      const newStats = {
        ...userStats,
        totalJournalEntries: userStats.totalJournalEntries + 1,
      };
      
      const updatedStats = updateAchievements(newStats);
      onStatsUpdate(updatedStats);
      saveUserStats(updatedStats);
      
      setNewTitle('');
      setNewContent('');
      setNewTags('');
      setNewMood('neutral');
      setShowNewEntry(false);
    }
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(entry => entry.id !== id));
    
    // Update stats
    const newStats = {
      ...userStats,
      totalJournalEntries: Math.max(0, userStats.totalJournalEntries - 1),
    };
    
    const updatedStats = updateAchievements(newStats);
    onStatsUpdate(updatedStats);
    saveUserStats(updatedStats);
  };

  const togglePin = (id: string) => {
    setEntries(entries.map(entry =>
      entry.id === id ? { ...entry, pinned: !entry.pinned } : entry
    ));
  };

  const moodIcons = {
    happy: { icon: Smile, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30' },
    neutral: { icon: Meh, color: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/30' },
    sad: { icon: Frown, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
    excited: { icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
    stressed: { icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' },
  };

  const allTags = Array.from(new Set(entries.flatMap(entry => entry.tags))).sort();
  
  const filteredEntries = entries.filter(entry => {
    if (filterTag && !entry.tags.includes(filterTag)) return false;
    if (searchQuery && !entry.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !entry.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const sortedEntries = [...filteredEntries].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return a.title.localeCompare(b.title);
      case 'mood':
        return (a.mood || 'neutral').localeCompare(b.mood || 'neutral');
      case 'date':
      default:
        return b.createdAt.getTime() - a.createdAt.getTime();
    }
  });

  const pinnedEntries = sortedEntries.filter(entry => entry.pinned);
  const regularEntries = sortedEntries.filter(entry => !entry.pinned);

  return (
    <div className="min-h-screen bg-gray-900 pb-24">
      <div className="p-6 pt-12">
        <div className="mb-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-lg">
              <Heart className="text-white" size={28} />
            </div>
            <h1 className="text-4xl font-bold text-white mb-3">My Journal</h1>
            <p className="text-gray-400 text-lg">Your personal space for thoughts and memories</p>
            <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-500">
              <span>{entries.length} entries</span>
              <span>•</span>
              <span>{pinnedEntries.length} pinned</span>
              <span>•</span>
              <span>Your story matters</span>
            </div>
          </div>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your memories..."
              className="w-full bg-gray-800 text-white pl-12 pr-5 py-4 rounded-2xl border border-gray-700 focus:border-purple-500 focus:outline-none transition-colors text-lg"
            />
          </div>
          
          {/* Filters Row */}
          <div className="flex gap-3 items-center flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="text-gray-400" size={18} />
              <select
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                className="bg-gray-800 text-white px-4 py-2 rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none text-sm"
              >
                <option value="">All tags</option>
                {allTags.map(tag => (
                  <option key={tag} value={tag}>#{tag}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center gap-2">
              <SortDesc className="text-gray-400" size={18} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'mood' | 'title')}
                className="bg-gray-800 text-white px-4 py-2 rounded-xl border border-gray-700 focus:border-purple-500 focus:outline-none text-sm"
              >
                <option value="date">Latest first</option>
                <option value="title">By title</option>
                <option value="mood">By mood</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-10">
          {!showNewEntry ? (
            <button
              onClick={() => setShowNewEntry(true)}
              className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white px-6 py-4 rounded-2xl transition-all duration-200 transform active:scale-95 flex items-center gap-3 font-medium shadow-lg"
            >
              <Plus size={22} />
              <span className="text-lg">New Entry</span>
            </button>
          ) : (
            <div className="bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-6 space-y-5 border border-gray-700/30">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Entry title..."
                className="w-full bg-gray-700 text-white px-5 py-4 rounded-xl border border-gray-600 focus:border-purple-500 focus:outline-none transition-colors text-xl font-semibold"
              />
              
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Hash className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    value={newTags}
                    onChange={(e) => setNewTags(e.target.value)}
                    placeholder="Tags (e.g., reflection, goals)"
                    className="w-full bg-gray-700 text-white pl-12 pr-5 py-3 rounded-xl border border-gray-600 focus:border-purple-500 focus:outline-none transition-colors"
                  />
                </div>
                <button
                  onClick={() => setShowFormattingHelp(!showFormattingHelp)}
                  className={`px-4 py-3 rounded-xl transition-all flex items-center gap-2 ${
                    showFormattingHelp 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <Type size={18} />
                  <HelpCircle size={16} />
                </button>
              </div>

              {showFormattingHelp && (
                <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600/50">
                  <h4 className="text-white font-medium mb-2">Formatting Guide:</h4>
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">
                    {getFormattingHelp()}
                  </pre>
                </div>
              )}
              
              <div>
                <label className="block text-gray-300 text-base font-medium mb-3">
                  How are you feeling?
                </label>
                <div className="flex gap-3 flex-wrap">
                  {Object.entries(moodIcons).map(([mood, { icon: Icon, color, bg, border }]) => (
                    <button
                      key={mood}
                      onClick={() => setNewMood(mood as JournalEntry['mood'])}
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 transform active:scale-95 capitalize border ${
                        newMood === mood
                          ? `${bg} ${color} ${border}`
                          : 'text-gray-400 bg-gray-700 border-gray-600 hover:bg-gray-600'
                      }`}
                    >
                      <Icon size={18} />
                      <span className="text-base">{mood}</span>
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Write your thoughts... (supports formatting like **bold**, *italic*, # headings, - bullet points)"
                rows={8}
                className="w-full bg-gray-700 text-white px-5 py-4 rounded-xl border border-gray-600 focus:border-purple-500 focus:outline-none transition-colors resize-none text-lg leading-relaxed font-mono"
              />
              
              <div className="flex gap-3 justify-end pt-2">
                <button
                  onClick={() => {
                    setShowNewEntry(false);
                    setNewTitle('');
                    setNewContent('');
                    setNewTags('');
                    setNewMood('neutral');
                    setShowFormattingHelp(false);
                  }}
                  className="px-5 py-3 text-gray-400 hover:text-white transition-all duration-200 transform active:scale-95 text-base"
                >
                  Cancel
                </button>
                <button
                  onClick={addEntry}
                  disabled={!newTitle.trim() || !newContent.trim()}
                  className="bg-purple-600 hover:bg-purple-700 active:bg-purple-800 disabled:bg-gray-700 disabled:text-gray-500 text-white px-6 py-3 rounded-xl transition-all duration-200 transform active:scale-95 font-medium text-base"
                >
                  Save Entry
                </button>
              </div>
            </div>
          )}
        </div>

        {pinnedEntries.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-white mb-5 flex items-center gap-3">
              <Pin className="text-yellow-400" size={24} />
              Pinned Memories
              <span className="bg-yellow-600 text-white text-sm px-3 py-1 rounded-full font-medium">
                {pinnedEntries.length}
              </span>
            </h2>
            <div className="space-y-5">
              {pinnedEntries.map((entry) => (
                <JournalEntryCard
                  key={entry.id}
                  entry={entry}
                  moodIcons={moodIcons}
                  onDelete={deleteEntry}
                  onTogglePin={togglePin}
                  onDownloadPDF={() => generateJournalPDF(entry)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="space-y-5">
          {regularEntries.map((entry) => (
            <JournalEntryCard
              key={entry.id}
              entry={entry}
              moodIcons={moodIcons}
              onDelete={deleteEntry}
              onTogglePin={togglePin}
              onDownloadPDF={() => generateJournalPDF(entry)}
            />
          ))}
        </div>

        {filteredEntries.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-800 rounded-full mx-auto flex items-center justify-center mb-6">
              <Heart className="text-gray-500" size={32} />
            </div>
            <div className="text-gray-500 text-2xl mb-4 font-medium">
              {searchQuery || filterTag ? 'No matching entries found' : 'Your journal awaits'}
            </div>
            <div className="text-gray-600 text-lg mb-8">
              {searchQuery || filterTag ? 'Try adjusting your search or filters' : 'Start writing to capture your precious memories and thoughts'}
            </div>
            {!searchQuery && !filterTag && (
              <button
                onClick={() => setShowNewEntry(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl transition-all duration-200 transform active:scale-95 font-medium text-lg shadow-lg"
              >
                Write your first entry
              </button>
            )}
          </div>
        )}

        {filteredEntries.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-2xl p-6 border border-gray-700/30">
              <div className="text-gray-400 text-lg mb-2">
                📖 Memory Bank: {filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'}
                {(searchQuery || filterTag) && ` found`}
              </div>
              <div className="text-gray-500 text-sm">
                Every entry is a step in your journey of self-discovery
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface JournalEntryCardProps {
  entry: JournalEntry;
  moodIcons: any;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
  onDownloadPDF: () => void;
}

const JournalEntryCard: React.FC<JournalEntryCardProps> = ({
  entry,
  moodIcons,
  onDelete,
  onTogglePin,
  onDownloadPDF,
}) => {
  const MoodIcon = moodIcons[entry.mood || 'neutral'].icon;
  const moodColor = moodIcons[entry.mood || 'neutral'].color;
  const moodBg = moodIcons[entry.mood || 'neutral'].bg;
  const moodBorder = moodIcons[entry.mood || 'neutral'].border;

  return (
    <div className={`bg-gradient-to-r from-gray-800 to-gray-800/80 rounded-2xl p-6 transition-all duration-200 border ${
      entry.pinned 
        ? 'border-yellow-500/30 shadow-lg shadow-yellow-500/10' 
        : 'border-gray-700/30 hover:border-gray-600/50'
    }`}>
      <div className="flex items-start justify-between mb-5">
        <div className="flex-1">
          <h3 className="text-2xl font-semibold text-white mb-3 font-serif">{entry.title}</h3>
          <div className="flex items-center gap-4 text-base text-gray-400 flex-wrap">
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              {entry.createdAt.toLocaleDateString()}
            </div>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full border ${moodBg} ${moodColor} ${moodBorder}`}>
              <MoodIcon size={16} />
              <span className="capitalize">{entry.mood}</span>
            </div>
          </div>
          {entry.tags.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {entry.tags.map(tag => (
                <span
                  key={tag}
                  className="bg-indigo-600/20 text-indigo-300 px-2 py-1 rounded-lg text-xs border border-indigo-500/30"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onTogglePin(entry.id)}
            className={`transition-all duration-200 transform active:scale-95 p-2 rounded-lg ${
              entry.pinned 
                ? 'text-yellow-400 bg-yellow-400/10' 
                : 'text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/10'
            }`}
          >
            <Pin size={18} />
          </button>
          <button
            onClick={onDownloadPDF}
            className="text-gray-400 hover:text-green-400 hover:bg-green-400/10 transition-all duration-200 transform active:scale-95 p-2 rounded-lg"
            title="Download as PDF"
          >
            <Download size={18} />
          </button>
          <button
            onClick={() => onDelete(entry.id)}
            className="text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200 transform active:scale-95 p-2 rounded-lg"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
      <div 
        className="text-gray-300 leading-relaxed whitespace-pre-wrap text-lg font-serif selection:bg-purple-500/30"
        dangerouslySetInnerHTML={{ __html: entry.formattedContent || entry.content }}
      />
    </div>
  );
};