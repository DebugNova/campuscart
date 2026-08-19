'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  ArrowLeft, 
  Building2, 
  Lock, 
  ExternalLink,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useMarketplace } from '@/lib/store';
import PaymentModal from '@/components/PaymentModal';
import HorizontalScrollContainer from '@/components/HorizontalScrollContainer';

export default function MessagesPage() {
  const { 
    conversations, 
    activeConversation,
    setActiveConversationId, 
    getConversationMessages,
    sendMessage, 
    currentUser, 
    getListingById 
  } = useMarketplace();

  const [messageInput, setMessageInput] = useState('');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedConv = activeConversation || conversations[0];
  const messages = selectedConv ? getConversationMessages(selectedConv.id) : [];
  const listing = selectedConv ? getListingById(selectedConv.listing_id) : null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSendMessage = (textToSend?: string) => {
    const content = textToSend || messageInput.trim();
    if (!content || !selectedConv) return;
    sendMessage(selectedConv.id, content);
    if (!textToSend) setMessageInput('');
  };

  const quickReplies = [
    'Is this item still available?',
    'Can you meet at the Central Library today?',
    'What hostel block are you located in?',
    'Can we test it before buying?'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-5rem)] flex flex-col">
      
      {/* Page Title */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900 uppercase tracking-tight">
              Campus Messages & Inquiries
            </h1>
            <p className="text-xs text-gray-500">Direct peer communication with verified campus students</p>
          </div>
        </div>
      </div>

      {/* Main Dual-Pane Chat Layout */}
      <div className="flex-1 mt-4 grid grid-cols-1 md:grid-cols-12 bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden min-h-0">
        
        {/* Left Sidebar: Conversations List */}
        <div className={`md:col-span-4 border-r border-gray-200 flex flex-col h-full ${selectedConv ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-3.5 bg-gray-50 border-b border-gray-200">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Active Chats ({conversations.length})
            </span>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            {conversations.length > 0 ? (
              conversations.map((conv) => {
                const isSelected = selectedConv?.id === conv.id;
                const otherUser = currentUser.id === conv.buyer_id ? conv.seller : conv.buyer;
                const unreadCount = currentUser.id === conv.buyer_id ? conv.unread_count_buyer : conv.unread_count_seller;

                return (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`w-full p-4 text-left flex items-start gap-3 transition-colors ${
                      isSelected 
                        ? 'bg-indigo-50/70 border-l-4 border-indigo-600' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    {/* User Avatar */}
                    <div className="relative shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={otherUser.avatar}
                        alt={otherUser.name}
                        className="w-11 h-11 rounded-full object-cover border border-gray-200"
                      />
                      {otherUser.verification_status === 'verified' && (
                        <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center ring-2 ring-white">
                          <ShieldCheck className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-xs text-gray-900 truncate">{otherUser.name}</h4>
                        <span className="text-[10px] text-gray-400">
                          {conv.last_message_time ? new Date(conv.last_message_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                        </span>
                      </div>

                      <div className="text-[11px] font-semibold text-indigo-700 truncate mt-0.5">
                        {conv.listing.title} • ₹{conv.listing.price}
                      </div>

                      <p className="text-xs text-gray-500 truncate mt-1">
                        {conv.last_message || 'Start conversation...'}
                      </p>
                    </div>

                    {unreadCount > 0 && !isSelected && (
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs text-gray-400 space-y-2">
                <MessageSquare className="w-8 h-8 mx-auto text-gray-300" />
                <p>No conversations yet. Inquire about any item on the marketplace to start chatting!</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Active Chat Window */}
        {selectedConv ? (
          <div className="md:col-span-8 flex flex-col h-full bg-gray-50/50">
            
            {/* Chat Header with Listing Snapshot */}
            <div className="p-3 sm:p-4 bg-white border-b border-gray-200 flex items-center justify-between gap-3 shadow-xs shrink-0">
              
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => setActiveConversationId(null)}
                  className="md:hidden p-1.5 rounded-lg hover:bg-gray-100 text-gray-600"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                {/* Product Snapshot */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedConv.listing.image || 'https://picsum.photos/seed/item/100/100'}
                  alt={selectedConv.listing.title}
                  className="w-11 h-11 rounded-xl object-cover border border-gray-200 shrink-0"
                />

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-xs sm:text-sm text-gray-900 truncate">
                      {selectedConv.listing.title}
                    </h3>
                    <span className="font-black text-xs sm:text-sm text-indigo-600 shrink-0">
                      ₹{selectedConv.listing.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500">
                    <span>Chatting with <strong>{currentUser.id === selectedConv.buyer_id ? selectedConv.seller.name : selectedConv.buyer.name}</strong></span>
                    <span className="text-gray-300">•</span>
                    <Link
                      href={`/listing/${listing?.slug || selectedConv.listing_id}`}
                      className="text-indigo-600 hover:underline flex items-center gap-0.5 font-bold"
                    >
                      <span>View Item</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Buy Now Button in Chat */}
              {listing && listing.status !== 'sold' && (
                <button
                  onClick={() => setIsPaymentModalOpen(true)}
                  className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 transition-all flex items-center gap-1.5 shrink-0"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Buy Item</span>
                </button>
              )}
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              
              {/* Trust banner */}
              <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-3 text-center text-xs text-emerald-900 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>You are chatting within CampusMart. Always meet in designated campus spots like the Library or Food Court.</span>
              </div>

              {messages.map((msg) => {
                const isMe = msg.sender_id === currentUser.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3 text-xs sm:text-sm leading-relaxed shadow-xs ${
                        isMe
                          ? 'bg-indigo-600 text-white rounded-br-none'
                          : 'bg-white text-gray-900 border border-gray-200/90 rounded-bl-none'
                      }`}
                    >
                      <p>{msg.text}</p>
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1 px-1">
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Canned Replies */}
            <div className="px-3 py-1.5 bg-slate-50/80 border-t border-gray-100 shrink-0">
              <HorizontalScrollContainer
                className="gap-2"
                containerClassName="w-full"
                step={200}
                showChevrons={true}
                gradientFades={true}
              >
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    onClick={() => handleSendMessage(reply)}
                    className="px-3 py-1.5 rounded-full bg-white hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 text-[11px] font-semibold text-gray-700 border border-gray-200/90 transition-all whitespace-nowrap shadow-2xs cursor-pointer"
                  >
                    {reply}
                  </button>
                ))}
              </HorizontalScrollContainer>
            </div>

            {/* Message Input Box */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 sm:p-4 bg-white border-t border-gray-200 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a message to discuss meetup spot, condition, or price..."
                className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={!messageInput.trim()}
                className="p-2.5 sm:px-5 sm:py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 text-white font-bold text-xs transition-colors flex items-center gap-1.5 shadow-md shadow-indigo-200"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>

          </div>
        ) : (
          <div className="hidden md:flex md:col-span-8 items-center justify-center p-12 text-center text-gray-400">
            <div>
              <MessageSquare className="w-12 h-12 mx-auto text-gray-300 mb-2" />
              <h3 className="font-bold text-gray-700">Select a conversation</h3>
              <p className="text-xs text-gray-400 mt-1">Choose a chat from the sidebar to message student sellers or buyers.</p>
            </div>
          </div>
        )}

      </div>

      {/* Payment checkout modal if triggered from chat */}
      {listing && (
        <PaymentModal
          listing={listing}
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
        />
      )}

    </div>
  );
}
