import React, { useState } from 'react';
import { Mail, Send, Inbox, Star, Trash2, Archive, Search, Menu, Settings, User, PlusCircle, Paperclip, Calendar, Clock, ChevronDown, Flag, MoreVertical } from 'lucide-react';

export default function EmailClient() {
    const [selectedFolder, setSelectedFolder] = useState('inbox');
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [composing, setComposing] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const folders = [
        { id: 'inbox', name: 'Inbox', icon: Inbox, count: 12 },
        { id: 'starred', name: 'Starred', icon: Star, count: 5 },
        { id: 'sent', name: 'Sent', icon: Send, count: 0 },
        { id: 'drafts', name: 'Drafts', icon: Mail, count: 3 },
        { id: 'archive', name: 'Archive', icon: Archive, count: 0 },
        { id: 'trash', name: 'Trash', icon: Trash2, count: 8 },
    ];

    const emails = [
        {
            id: 1,
            from: 'Lohith',
            email: 'lohith@sattva.com',
            subject: 'Welcome to Sattva Mail',
            preview: 'This is your first test email...',
            body: 'Hi Lohith,\n\nWelcome to Sattva Mail.\n\nThis is a test email.\n\nThanks'
      },
        {
            id: 2,
            from: 'Sunil',
            email: 'Sunil@sattva.com',
            subject: 'Welcome to Sattva Mail',
            preview: 'Following up on yesterday\'s discussion about the development timeline...',
            time: '9:15 AM',
            read: false,
            starred: false,
            flagged: true,
            hasAttachment: false,
            body: 'Hi,\n\nFollowing up on yesterday\'s discussion about the development timeline. We\'ve made significant progress on the backend infrastructure and should be ready for testing by next week.\n\nCurrent status:\n✓ Database schema finalized\n✓ API endpoints implemented\n⏳ Frontend integration in progress\n\nPlease let me know if you have any concerns.\n\nThanks,\nSunil'
        },
        {
            id: 3,
            from: 'Saranya',
            email: 'Saranya@sattva.com',
            subject: 'Welcome to Sattva Mail',
            preview: 'Excited to share the latest design iterations for the mobile app...',
            time: 'Yesterday',
            read: true,
            starred: false,
            flagged: false,
            hasAttachment: true,
            body: 'Hey,\n\nExcited to share the latest design iterations for the mobile app. I\'ve incorporated all the feedback from last week\'s review session.\n\nYou can view the mockups in the attached Figma file. Looking forward to your thoughts!\n\nBest,\nSaranya'
        },
        {
            id: 4,
            from: 'Shobha',
            email: 'Shobha@sattva.com',
            subject: 'Invoice #2847 - Payment Confirmation',
            preview: 'This email confirms that we have received your payment for invoice...',
            time: 'Yesterday',
            read: true,
            starred: false,
            flagged: false,
            hasAttachment: true,
            body: 'Dear Customer,\n\nThis email confirms that we have received your payment for invoice #2847. The amount of $2,450.00 has been successfully processed.\n\nTransaction details:\n- Date: January 1, 2026\n- Amount: $2,450.00\n- Payment Method: Wire Transfer\n\nThank you for your business.\n\nRegards,\nShobha'
        },
        {
            id: 5,
            from: 'Nisha',
            email: 'Nisha@sattva.com',
            subject: 'Re: Partnership Proposal',
            preview: 'Thank you for reaching out! We\'re definitely interested in exploring...',
            time: 'Jan 1',
            read: true,
            starred: true,
            flagged: false,
            hasAttachment: false,
            body: 'Hi,\n\nThank you for reaching out! We\'re definitely interested in exploring a partnership. Your platform aligns well with our growth strategy.\n\nCould we schedule a call next week to discuss the details? I\'m available Tuesday through Thursday afternoons.\n\nLooking forward to connecting!\n\nNisha'
        },
    ];

    const getFilteredEmails = () => {
        if (selectedFolder === 'starred') {
            return emails.filter(e => e.starred);
        }
        return emails;
    };

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-white border-r border-gray-200 flex flex-col overflow-hidden`}>
                <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
                            <Mail className="w-6 h-6" />
                            MailPro
                        </h1>
                    </div>
                    <button
                        onClick={() => setComposing(true)}
                        className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2"
                    >
                        <PlusCircle className="w-5 h-5" />
                        Compose
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-3">
                    {folders.map(folder => (
                        <button
                            key={folder.id}
                            onClick={() => {
                                setSelectedFolder(folder.id);
                                setSelectedEmail(null);
                            }}
                            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg mb-1 transition-colors ${selectedFolder === folder.id
                                    ? 'bg-blue-50 text-blue-600'
                                    : 'text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <folder.icon className="w-5 h-5" />
                                <span className="font-medium">{folder.name}</span>
                            </div>
                            {folder.count > 0 && (
                                <span className={`text-xs px-2 py-0.5 rounded-full ${selectedFolder === folder.id
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-700'
                                    }`}>
                                    {folder.count}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="p-3 border-t border-gray-200">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg">
                        <Settings className="w-5 h-5" />
                        <span className="font-medium">Settings</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 px-6 py-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 hover:bg-gray-100 rounded-lg"
                        >
                            <Menu className="w-5 h-5 text-gray-600" />
                        </button>

                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search emails..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="p-2 hover:bg-gray-100 rounded-lg">
                                <Calendar className="w-5 h-5 text-gray-600" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg">
                                <User className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Email List */}
                    <div className={`${selectedEmail ? 'w-96' : 'flex-1'} bg-white border-r border-gray-200 flex flex-col`}>
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-semibold text-gray-900 capitalize">{selectedFolder}</h2>
                        </div>

                        <div className="flex-1 overflow-y-auto">
                            {getFilteredEmails().map(email => (
                                <div
                                    key={email.id}
                                    onClick={() => setSelectedEmail(email)}
                                    className={`px-6 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${!email.read ? 'bg-blue-50/30' : ''
                                        } ${selectedEmail?.id === email.id ? 'bg-blue-50' : ''}`}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`font-semibold text-gray-900 truncate ${!email.read ? 'font-bold' : ''}`}>
                                                    {email.from}
                                                </span>
                                                {email.hasAttachment && (
                                                    <Paperclip className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                                )}
                                            </div>
                                            <div className={`text-sm mb-1 truncate ${!email.read ? 'font-semibold text-gray-900' : 'text-gray-900'}`}>
                                                {email.subject}
                                            </div>
                                            <div className="text-sm text-gray-500 truncate">
                                                {email.preview}
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-2 flex-shrink-0">
                                            <span className="text-xs text-gray-500">{email.time}</span>
                                            <div className="flex gap-1">
                                                {email.starred && (
                                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                                )}
                                                {email.flagged && (
                                                    <Flag className="w-4 h-4 text-red-500 fill-red-500" />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Email Detail / Compose */}
                    {(selectedEmail || composing) && (
                        <div className="flex-1 bg-white flex flex-col">
                            {composing ? (
                                // Compose View
                                <>
                                    <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                                        <h2 className="text-lg font-semibold">New Message</h2>
                                        <button
                                            onClick={() => setComposing(false)}
                                            className="text-gray-500 hover:text-gray-700"
                                        >
                                            ×
                                        </button>
                                    </div>
                                    <div className="flex-1 flex flex-col p-6">
                                        <div className="space-y-4 mb-6">
                                            <div className="flex items-center gap-3">
                                                <label className="text-sm font-medium text-gray-700 w-16">To:</label>
                                                <input
                                                    type="email"
                                                    placeholder="recipient@example.com"
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <label className="text-sm font-medium text-gray-700 w-16">Subject:</label>
                                                <input
                                                    type="text"
                                                    placeholder="Email subject"
                                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                />
                                            </div>
                                        </div>
                                        <textarea
                                            placeholder="Write your message..."
                                            className="flex-1 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                        />
                                        <div className="flex items-center justify-between mt-4">
                                            <div className="flex gap-2">
                                                <button className="p-2 hover:bg-gray-100 rounded-lg" title="Attach file">
                                                    <Paperclip className="w-5 h-5 text-gray-600" />
                                                </button>
                                            </div>
                                            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2">
                                                <Send className="w-4 h-4" />
                                                Send
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                // Email Detail View
                                <>
                                    <div className="px-6 py-4 border-b border-gray-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-xl font-semibold text-gray-900">{selectedEmail.subject}</h2>
                                            <button
                                                onClick={() => setSelectedEmail(null)}
                                                className="text-gray-500 hover:text-gray-700 lg:hidden"
                                            >
                                                ×
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                                                    {selectedEmail.from.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900">{selectedEmail.from}</div>
                                                    <div className="text-sm text-gray-500">{selectedEmail.email}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm text-gray-500">{selectedEmail.time}</span>
                                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                                    <Star className={`w-5 h-5 ${selectedEmail.starred ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} />
                                                </button>
                                                <button className="p-2 hover:bg-gray-100 rounded-lg">
                                                    <MoreVertical className="w-5 h-5 text-gray-400" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex-1 overflow-y-auto px-6 py-6">
                                        <div className="prose max-w-none">
                                            <p className="whitespace-pre-wrap text-gray-700">{selectedEmail.body}</p>
                                        </div>
                                    </div>

                                    <div className="px-6 py-4 border-t border-gray-200 flex gap-3">
                                        <button className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2">
                                            <Send className="w-4 h-4" />
                                            Reply
                                        </button>
                                        <button className="px-4 py-2.5 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 flex items-center gap-2">
                                            <Archive className="w-4 h-4" />
                                            Archive
                                        </button>
                                        <button className="px-4 py-2.5 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 flex items-center gap-2">
                                            <Trash2 className="w-4 h-4" />
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
