import React, { useState } from 'react';
import {
  Building2, MapPin, Users, Award, Star, TrendingUp,
  Phone, Mail, Globe, Calendar, Heart, CheckCircle,
  Filter, Plus, Search, BarChart3,
  Info as InfoIcon
} from 'lucide-react';

const OrganizationsScreen = ({ darkMode, showToast, onRegisterClick }) => {
  const [viewMode, setViewMode] = useState('all'); // 'all', 'verified', 'sponsors'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrg, setSelectedOrg] = useState(null);

  // Mock organizations data
  const organizations = [
    {
      id: 1,
      name: 'Food For All Foundation',
      logo: '🍲',
      category: 'Food Security',
      verified: true,
      sponsor: true,
      location: 'Johannesburg',
      members: 245,
      impact: '12,000+ meals served',
      rating: 4.8,
      description: 'Combating hunger and food insecurity in underprivileged communities through sustainable food programs.',
      contact: {
        email: 'contact@foodforall.org',
        phone: '+27 11 123 4567',
        website: 'www.foodforall.org'
      },
      stats: {
        volunteers: 245,
        events: 48,
        hoursContributed: 2400
      },
      sponsorshipLevel: 'Platinum',
      joinedDate: '2023-01-15'
    },
    {
      id: 2,
      name: 'Green Earth Initiative',
      logo: '🌍',
      category: 'Environment',
      verified: true,
      sponsor: true,
      location: 'Cape Town',
      members: 189,
      impact: '50+ parks cleaned',
      rating: 4.9,
      description: 'Environmental conservation through community-driven clean-up drives and sustainability education.',
      contact: {
        email: 'info@greenearth.org',
        phone: '+27 21 987 6543',
        website: 'www.greenearth.org'
      },
      stats: {
        volunteers: 189,
        events: 35,
        hoursContributed: 1850
      },
      sponsorshipLevel: 'Gold',
      joinedDate: '2023-03-20'
    },
    {
      id: 3,
      name: 'Tech Education Vuka',
      logo: '💻',
      category: 'Education',
      verified: true,
      sponsor: false,
      location: 'Pretoria',
      members: 156,
      impact: '500+ students taught',
      rating: 4.7,
      description: 'Bridging the digital divide by teaching coding and technology skills to youth in townships.',
      contact: {
        email: 'learn@techedu.org',
        phone: '+27 12 345 6789',
        website: 'www.techedu.org'
      },
      stats: {
        volunteers: 156,
        events: 28,
        hoursContributed: 1680
      },
      sponsorshipLevel: null,
      joinedDate: '2023-06-10'
    },
    {
      id: 4,
      name: 'Healthcare Heroes',
      logo: '⚕️',
      category: 'Healthcare',
      verified: true,
      sponsor: true,
      location: 'Durban',
      members: 203,
      impact: '3,000+ checkups',
      rating: 4.9,
      description: 'Providing free medical checkups and health education in rural and underserved areas.',
      contact: {
        email: 'care@healthheroes.org',
        phone: '+27 31 234 5678',
        website: 'www.healthheroes.org'
      },
      stats: {
        volunteers: 203,
        events: 42,
        hoursContributed: 2230
      },
      sponsorshipLevel: 'Platinum',
      joinedDate: '2023-02-28'
    },
    {
      id: 5,
      name: 'Community Sports Alliance',
      logo: '⚽',
      category: 'Sports',
      verified: false,
      sponsor: false,
      location: 'Port Elizabeth',
      members: 92,
      impact: '200+ youth engaged',
      rating: 4.5,
      description: 'Using sports to promote youth development, teamwork, and healthy lifestyles.',
      contact: {
        email: 'info@sportsalliance.org',
        phone: '+27 41 876 5432',
        website: 'www.sportsalliance.org'
      },
      stats: {
        volunteers: 92,
        events: 18,
        hoursContributed: 920
      },
      sponsorshipLevel: null,
      joinedDate: '2023-08-05'
    }
  ];

  const filteredOrgs = organizations
    .filter(org => {
      if (viewMode === 'verified') return org.verified;
      if (viewMode === 'sponsors') return org.sponsor;
      return true;
    })
    .filter(org =>
      org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      org.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const handleJoinOrg = (org) => {
    showToast(`Joined ${org.name}!`, 'success');
  };

  const handleContactOrg = (org) => {
    setSelectedOrg(org);
  };

  return (
    <div className={`space-y-6 animate-fade-in min-h-screen py-8 px-2 sm:px-6 md:px-12 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white' : 'bg-gradient-to-br from-blue-50/30 via-indigo-50/30 to-white/80 text-gray-900'}`}>
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className={`text-3xl lg:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>Organizations</h1>
          <p className={`text-base mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Discover and connect with verified organizations making an impact</p>
        </div>
        <button
          onClick={onRegisterClick}
          className="flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-blue-500 via-teal-400 to-purple-500 text-white rounded-2xl font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition-all text-base"
        >
          <Plus className="w-5 h-5" />
          Register Organization
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Organizations', value: organizations.length, icon: Building2, color: 'blue' },
          { label: 'Verified Partners', value: organizations.filter(o => o.verified).length, icon: CheckCircle, color: 'emerald' },
          { label: 'Active Sponsors', value: organizations.filter(o => o.sponsor).length, icon: Award, color: 'purple' },
          { label: 'Total Members', value: organizations.reduce((sum, o) => sum + o.members, 0), icon: Users, color: 'teal' }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className={`p-7 rounded-2xl bg-vuka border border-blue-100 shadow-lg hover:shadow-2xl transition-all text-white`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-8 h-8 text-${stat.color}-400`} />
              </div>
              <div className="text-3xl font-extrabold text-gray-900">{stat.value}</div>
              <div className="text-base text-gray-600">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative rounded-2xl bg-white shadow-lg border border-blue-100">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search organizations..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-0 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white text-gray-900 text-base"
            />
          </div>
        </div>
        {/* View Mode Filters */}
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'verified', label: 'Verified' },
            { id: 'sponsors', label: 'Sponsors' }
          ].map(mode => (
            <button
              key={mode.id}
              onClick={() => setViewMode(mode.id)}
              className={`px-7 py-3 rounded-2xl font-bold transition-all text-base shadow-md border border-blue-100 ${
                viewMode === mode.id
                  ? 'bg-gradient-to-r from-blue-500 via-teal-400 to-purple-500 text-white shadow-xl scale-105'
                  : 'bg-white text-blue-700 hover:bg-blue-50'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Organizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredOrgs.map(org => (
          <div
            key={org.id}
            tabIndex={0}
            aria-label={`Organization: ${org.name}`}
            className={`group relative rounded-2xl p-7 bg-white text-gray-900 border border-blue-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] focus:scale-[1.03] focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer`}
          >
            {/* Hover Overlay with Quick Actions */}
            <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-300 bg-blue-50/80 rounded-2xl flex flex-col justify-center items-center gap-4 pointer-events-none">
              <button
                onClick={() => handleJoinOrg(org)}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 via-teal-400 to-purple-500 text-white rounded-xl font-bold shadow-lg hover:scale-105 transition-all text-base flex items-center gap-2 pointer-events-auto"
                aria-label={`Join ${org.name}`}
              >
                <Heart className="w-5 h-5" /> Join
              </button>
              <button
                onClick={() => handleContactOrg(org)}
                className="px-6 py-3 bg-white text-blue-700 border border-blue-100 rounded-xl font-bold shadow hover:bg-blue-50 transition-all text-base flex items-center gap-2 pointer-events-auto"
                aria-label={`Contact ${org.name}`}
              >
                <Mail className="w-5 h-5" /> Contact
              </button>
              <button
                className="px-6 py-3 bg-gradient-to-r from-teal-400 to-blue-500 text-white rounded-xl font-bold shadow hover:scale-105 transition-all text-base flex items-center gap-2 pointer-events-auto"
                aria-label={`Learn more about ${org.name}`}
              >
                <InfoIcon className="w-5 h-5" /> Learn More
              </button>
            </div>
            {/* Sponsor Badge with Tooltip */}
            {org.sponsor && (
              <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold rounded-full shadow" title="Sponsor Organization" aria-label="Sponsor Organization">
                {org.sponsorshipLevel}
              </div>
            )}
            {/* Organization Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="text-5xl" title={org.name} aria-label={org.name}>{org.logo}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-gray-900">{org.name}</h3>
                  {org.verified && (
                    <span title="Verified Organization" aria-label="Verified Organization">
                      <CheckCircle className="w-5 h-5 text-blue-400" />
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{org.category}</p>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-blue-300" />
                    <span className="text-blue-600">{org.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-purple-300" />
                    <span className="text-purple-600">{org.members}</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(org.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-blue-100'}`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-blue-700">{org.rating}</span>
            </div>
            {/* Description */}
            <p className="text-sm mb-4 line-clamp-2 text-gray-700">{org.description}</p>
            {/* Impact Badge */}
            <div className="px-4 py-2 rounded-xl mb-4 bg-gradient-to-r from-teal-100 via-blue-50 to-purple-100 border border-blue-100">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-500" />
                <span className="text-sm font-semibold text-teal-700">{org.impact}</span>
              </div>
            </div>
            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center p-2 rounded-lg bg-blue-50">
                <div className="text-lg font-bold text-blue-700">{org.stats.events}</div>
                <div className="text-xs text-blue-400">Events</div>
              </div>
              <div className="text-center p-2 rounded-lg bg-teal-50">
                <div className="text-lg font-bold text-teal-700">{org.stats.volunteers}</div>
                <div className="text-xs text-teal-400">Volunteers</div>
              </div>
              <div className="text-center p-2 rounded-lg bg-purple-50">
                <div className="text-lg font-bold text-purple-700">{org.stats.hoursContributed}</div>
                <div className="text-xs text-purple-400">Hours</div>
              </div>
            </div>
            {/* Actions (visible on mobile, fallback) */}
            <div className="flex gap-2 lg:hidden">
              <button
                onClick={() => handleJoinOrg(org)}
                className="flex-1 py-2.5 bg-gradient-to-r from-blue-500 via-teal-400 to-purple-500 text-white rounded-2xl font-bold shadow-lg hover:scale-105 hover:shadow-xl transition-all"
                aria-label={`Join ${org.name}`}
              >
                Join
              </button>
              <button
                onClick={() => handleContactOrg(org)}
                className="px-4 py-2.5 rounded-2xl font-bold transition-all bg-white text-blue-700 border border-blue-100 shadow hover:bg-blue-50"
                aria-label={`Contact ${org.name}`}
              >
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Contact Modal */}
      {selectedOrg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div
            className="relative w-full max-w-lg rounded-2xl p-8 bg-gradient-to-br from-white via-blue-50 to-purple-100 shadow-2xl border border-blue-100"
          >
            <button
              onClick={() => setSelectedOrg(null)}
              className="absolute top-4 right-4 text-blue-400 hover:text-blue-600 text-2xl"
            >
              ✕
            </button>
            <h2 className="text-3xl font-extrabold mb-6 text-blue-700">Contact {selectedOrg.name}</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="w-6 h-6 text-blue-400" />
                <a href={`mailto:${selectedOrg.contact.email}`} className="text-blue-700 hover:underline text-lg font-bold">
                  {selectedOrg.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-teal-400" />
                <a href={`tel:${selectedOrg.contact.phone}`} className="text-teal-700 hover:underline text-lg font-bold">
                  {selectedOrg.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <Globe className="w-6 h-6 text-purple-400" />
                <a href={`https://${selectedOrg.contact.website}`} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:underline text-lg font-bold">
                  {selectedOrg.contact.website}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrganizationsScreen;
