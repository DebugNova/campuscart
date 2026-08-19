'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { 
  College, 
  Category, 
  UserProfile, 
  Listing, 
  Conversation, 
  Message, 
  Order, 
  Report, 
  NotificationItem, 
  MarketplaceFilter, 
  ListingStatus, 
  ItemCondition,
  ReportReason
} from './types';
import { 
  COLLEGES, 
  CATEGORIES, 
  DEMO_USERS, 
  INITIAL_LISTINGS, 
  INITIAL_CONVERSATIONS, 
  INITIAL_MESSAGES, 
  INITIAL_ORDERS, 
  INITIAL_REPORTS, 
  INITIAL_NOTIFICATIONS 
} from './mock-data';

interface MarketplaceContextType {
  // Authentication, Colleges & Users
  isAuthenticated: boolean;
  colleges: College[];
  currentCollege: College;
  setCurrentCollegeId: (id: string) => void;
  currentUser: UserProfile;
  setCurrentUserId: (id: string | null) => void;
  availableUsers: UserProfile[];
  updateCurrentUser: (updates: Partial<UserProfile>) => void;
  submitStudentVerification: (collegeId: string, studentId: string, department: string, year: string, docUrl?: string) => void;
  login: (userId: string) => void;
  loginWithDemo: (userId?: string) => void;
  loginWithGoogle: (details?: { email?: string; name?: string; avatar?: string; collegeId?: string }) => Promise<void>;
  loginWithEmail: (email: string, collegeId?: string, name?: string) => Promise<void>;
  logout: () => void;
  
  // Categories & Listings
  categories: Category[];
  listings: Listing[];
  myListings: Listing[];
  savedListings: Listing[];
  getListingById: (idOrSlug: string) => Listing | undefined;
  createListing: (data: Omit<Listing, 'id' | 'seller' | 'seller_id' | 'views' | 'favorites_count' | 'created_at' | 'updated_at' | 'status'>) => Listing;
  updateListing: (id: string, updates: Partial<Listing>) => void;
  deleteListing: (id: string) => void;
  updateListingStatus: (id: string, status: ListingStatus) => void;
  incrementListingViews: (id: string) => void;

  // Favorites
  favorites: string[]; // listing IDs
  toggleFavorite: (listingId: string) => boolean;
  isFavorite: (listingId: string) => boolean;
  clearFavorites: () => void;
  
  // Messaging
  conversations: Conversation[];
  activeConversation: Conversation | null;
  setActiveConversationId: (id: string | null) => void;
  getConversationMessages: (convId: string) => Message[];
  sendMessage: (convId: string, text: string, isOffer?: boolean, offerAmount?: number) => void;
  startOrGetConversation: (listingId: string, initialMessage?: string) => Conversation;
  markConversationAsRead: (convId: string) => void;

  // Orders & Payments
  orders: Order[];
  createOrder: (listingId: string, paymentMethod: 'upi' | 'razorpay' | 'cash_on_pickup', transactionId?: string) => Order;
  completeOrderWithPickupCode: (orderId: string, code: string) => boolean;

  // Reports & Moderation
  reports: Report[];
  submitReport: (reason: ReportReason, description: string, listingId?: string, reportedUserId?: string) => void;
  resolveReport: (reportId: string, action: 'actioned' | 'dismissed', actionTakenNote?: string) => void;
  adminVerifyUser: (userId: string) => void;

  // Notifications
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  // Filter & Search helper
  filter: MarketplaceFilter;
  setFilter: React.Dispatch<React.SetStateAction<MarketplaceFilter>>;
  resetFilter: () => void;
  filteredListings: Listing[];

  // Toast System
  toast: { message: string; type: 'success' | 'info' | 'warning' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  dismissToast: () => void;
}

const STORAGE_KEY = 'campusmart_app_state_v1';

const defaultFilter: MarketplaceFilter = {
  searchQuery: '',
  collegeId: 'rgu',
  categoryId: 'all',
  minPrice: undefined,
  maxPrice: undefined,
  condition: 'all',
  location: 'all',
  verifiedOnly: false,
  negotiableOnly: false,
  status: 'active',
  sortBy: 'recommended'
};

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [colleges] = useState<College[]>(COLLEGES);
  const [categories] = useState<Category[]>(CATEGORIES);
  const [availableUsers, setAvailableUsers] = useState<UserProfile[]>(DEMO_USERS);
  const [currentUserId, setCurrentUserId] = useState<string | null>('user_kaustab');
  const [currentCollegeId, setCurrentCollegeIdState] = useState<string>('rgu');

  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [favorites, setFavorites] = useState<string[]>(['listing_monitor_03', 'listing_casio_10']);
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>(INITIAL_MESSAGES as Record<string, Message[]>);
  const [activeConversationId, setActiveConversationId] = useState<string | null>('conv_01');
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' | 'error' } | null>(null);

  const [filter, setFilter] = useState<MarketplaceFilter>({ ...defaultFilter, collegeId: 'rgu' });
  const [isHydrated, setIsHydrated] = useState(false);

  const isAuthenticated = useMemo(() => {
    return Boolean(currentUserId && currentUserId !== 'guest');
  }, [currentUserId]);

  // Load from local storage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.listings) setListings(parsed.listings);
          if (parsed.favorites) setFavorites(parsed.favorites);
          if (parsed.conversations) setConversations(parsed.conversations);
          if (parsed.messagesMap) setMessagesMap(parsed.messagesMap);
          if (parsed.orders) setOrders(parsed.orders);
          if (parsed.reports) setReports(parsed.reports);
          if (parsed.notifications) setNotifications(parsed.notifications);
          if (parsed.availableUsers) setAvailableUsers(parsed.availableUsers);
          if (parsed.currentUserId) setCurrentUserId(parsed.currentUserId);
          if (parsed.currentCollegeId) {
            setCurrentCollegeIdState(parsed.currentCollegeId);
            setFilter(prev => ({ ...prev, collegeId: parsed.currentCollegeId }));
          }
        }
      } catch (e) {
        console.warn('Could not load saved state from localStorage:', e);
      }
      setIsHydrated(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Save to local storage on changes
  useEffect(() => {
    if (!isHydrated) return;
    try {
      const payload = {
        listings,
        favorites,
        conversations,
        messagesMap,
        orders,
        reports,
        notifications,
        availableUsers,
        currentUserId,
        currentCollegeId
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Could not persist state to localStorage:', e);
    }
  }, [listings, favorites, conversations, messagesMap, orders, reports, notifications, availableUsers, currentUserId, currentCollegeId, isHydrated]);

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    setToast({ message, type });
    const timer = setTimeout(() => {
      setToast(null);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const currentUser = useMemo(() => {
    return availableUsers.find(u => u.id === currentUserId) || availableUsers[0];
  }, [availableUsers, currentUserId]);

  const currentCollege = useMemo(() => {
    return colleges.find(c => c.id === currentCollegeId) || colleges[0];
  }, [colleges, currentCollegeId]);

  const setCurrentCollegeId = useCallback((id: string) => {
    setCurrentCollegeIdState(id);
    setFilter(f => ({ ...f, collegeId: id }));
  }, []);

  const updateCurrentUser = useCallback((updates: Partial<UserProfile>) => {
    setAvailableUsers(prev => prev.map(user => {
      if (user.id === currentUserId) {
        return { ...user, ...updates };
      }
      return user;
    }));
    showToast('Profile updated successfully', 'success');
  }, [currentUserId, showToast]);

  const login = useCallback((userId: string) => {
    setCurrentUserId(userId);
    const targetUser = availableUsers.find(u => u.id === userId);
    if (targetUser) {
      setCurrentCollegeIdState(targetUser.college_id);
      setFilter(f => ({ ...f, collegeId: targetUser.college_id }));
      showToast(`Welcome back, ${targetUser.name}!`, 'success');
    } else {
      showToast('Logged in successfully', 'success');
    }
  }, [availableUsers, showToast]);

  const loginWithDemo = useCallback((userId: string = 'user_kaustab') => {
    setCurrentUserId(userId);
    const targetUser = availableUsers.find(u => u.id === userId) || DEMO_USERS[0];
    setCurrentCollegeIdState(targetUser.college_id);
    setFilter(f => ({ ...f, collegeId: targetUser.college_id }));
    showToast(`Welcome back, ${targetUser.name}! (RGU Admin 👑)`, 'success');
  }, [availableUsers, showToast]);

  const loginWithGoogle = useCallback(async (details?: { email?: string; name?: string; avatar?: string; collegeId?: string }) => {
    const email = details?.email || 'kaustab.borah44@gmail.com';
    const name = details?.name || 'Kaustab Borah';
    const avatar = details?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80';
    const collegeId = details?.collegeId || 'rgu';

    // Find if user already exists
    const existing = availableUsers.find(u => u.email.toLowerCase() === email.toLowerCase() || u.id === 'user_kaustab');
    if (existing) {
      setCurrentUserId(existing.id);
      setCurrentCollegeIdState(existing.college_id);
      setFilter(f => ({ ...f, collegeId: existing.college_id }));
      showToast(`Signed in with Google as ${existing.name}`, 'success');
    } else {
      const collegeObj = colleges.find(c => c.id === collegeId) || colleges[0];
      const newUser: UserProfile = {
        id: `user_google_${Date.now()}`,
        name,
        email,
        avatar,
        college_id: collegeId,
        college_name: collegeObj.name,
        verification_status: 'verified',
        role: email.toLowerCase().includes('admin') || email.toLowerCase().includes('kaustab') ? 'admin' : 'student',
        rating: 5.0,
        rating_count: 1,
        joined_date: 'August 2024',
        bio: `Verified student at ${collegeObj.name}.`
      };
      setAvailableUsers(prev => [newUser, ...prev]);
      setCurrentUserId(newUser.id);
      setCurrentCollegeIdState(collegeId);
      setFilter(f => ({ ...f, collegeId }));
      showToast(`Welcome to CampusMart, ${name}! (Google Verified)`, 'success');
    }
  }, [availableUsers, colleges, showToast]);

  const loginWithEmail = useCallback(async (email: string, collegeId?: string, name?: string) => {
    const matchedCollege = colleges.find(c => c.id === collegeId) || colleges[0];
    const existing = availableUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      setCurrentUserId(existing.id);
      setCurrentCollegeIdState(existing.college_id);
      setFilter(f => ({ ...f, collegeId: existing.college_id }));
      showToast(`Welcome back, ${existing.name}!`, 'success');
    } else {
      const displayName = name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      const isEdu = email.includes('.edu') || email.includes('.ac.in');
      const newUser: UserProfile = {
        id: `user_custom_${Date.now()}`,
        name: displayName,
        email,
        avatar: `https://images.unsplash.com/photo-${1534528741775 + (Date.now() % 1000)}?w=160&auto=format&fit=crop&q=80`,
        college_id: matchedCollege.id,
        college_name: matchedCollege.name,
        verification_status: isEdu ? 'verified' : 'pending',
        role: 'student',
        rating: 5.0,
        rating_count: 0,
        joined_date: 'August 2024',
        bio: `Student at ${matchedCollege.name}.`
      };
      setAvailableUsers(prev => [newUser, ...prev]);
      setCurrentUserId(newUser.id);
      setCurrentCollegeIdState(matchedCollege.id);
      setFilter(f => ({ ...f, collegeId: matchedCollege.id }));
      showToast(`Welcome to CampusMart, ${displayName}!`, 'success');
    }
  }, [availableUsers, colleges, showToast]);

  const logout = useCallback(() => {
    setCurrentUserId(null);
    showToast('Logged out of CampusMart', 'info');
  }, [showToast]);

  const submitStudentVerification = useCallback((collegeId: string, studentId: string, department: string, year: string) => {
    setAvailableUsers(prev => prev.map(user => {
      if (user.id === currentUserId) {
        return {
          ...user,
          college_id: collegeId,
          student_id_number: studentId,
          department,
          year_of_study: year,
          verification_status: 'verified',
          verified_at: new Date().toISOString().split('T')[0]
        };
      }
      return user;
    }));
    
    // Add notification
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      user_id: currentUserId || currentUser.id,
      type: 'verification',
      title: 'Student ID Verified!',
      message: 'Your institutional college credential was verified. Verified Student badge activated.',
      link: '/profile',
      read: false,
      created_at: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
    showToast('Student ID verified successfully! Badge active.', 'success');
  }, [currentUserId, currentUser.id, showToast]);

  const getListingById = useCallback((idOrSlug: string) => {
    return listings.find(item => item.id === idOrSlug || item.slug === idOrSlug);
  }, [listings]);

  const createListing = useCallback((data: Omit<Listing, 'id' | 'seller' | 'seller_id' | 'views' | 'favorites_count' | 'created_at' | 'updated_at' | 'status'>) => {
    const slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Math.random().toString(36).substring(2, 6);
    const newListing: Listing = {
      ...data,
      id: `listing_${Date.now()}`,
      seller_id: currentUser.id,
      seller: {
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
        rating: currentUser.rating,
        rating_count: currentUser.rating_count,
        verification_status: currentUser.verification_status,
        college_id: currentUser.college_id,
        college_name: currentUser.college_name,
        hostel_block: currentUser.hostel_block
      },
      college_id: data.college_id || currentUser.college_id,
      slug,
      views: 1,
      favorites_count: 0,
      status: 'active',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    setListings(prev => [newListing, ...prev]);
    showToast('Listing published to campus successfully!', 'success');
    return newListing;
  }, [currentUser, showToast]);

  const updateListing = useCallback((id: string, updates: Partial<Listing>) => {
    setListings(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          ...updates,
          updated_at: new Date().toISOString()
        };
      }
      return item;
    }));
    showToast('Listing updated', 'success');
  }, [showToast]);

  const deleteListing = useCallback((id: string) => {
    setListings(prev => prev.filter(item => item.id !== id));
    showToast('Listing removed from marketplace', 'info');
  }, [showToast]);

  const updateListingStatus = useCallback((id: string, status: ListingStatus) => {
    setListings(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status, updated_at: new Date().toISOString() };
      }
      return item;
    }));
    const label = status === 'sold' ? 'Marked as Sold! 🎉' : status === 'reserved' ? 'Listing Reserved' : 'Listing is now Active';
    showToast(label, 'success');
  }, [showToast]);

  const incrementListingViews = useCallback((id: string) => {
    setListings(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, views: (item.views || 0) + 1 };
      }
      return item;
    }));
  }, []);

  const toggleFavorite = useCallback((listingId: string) => {
    let isNowFav = false;
    setFavorites(prev => {
      if (prev.includes(listingId)) {
        isNowFav = false;
        return prev.filter(id => id !== listingId);
      } else {
        isNowFav = true;
        return [...prev, listingId];
      }
    });

    setListings(prev => prev.map(item => {
      if (item.id === listingId) {
        return {
          ...item,
          favorites_count: Math.max(0, (item.favorites_count || 0) + (isNowFav ? 1 : -1))
        };
      }
      return item;
    }));

    showToast(isNowFav ? 'Added to Saved Items' : 'Removed from Saved Items', 'info');
    return isNowFav;
  }, [showToast]);

  const isFavorite = useCallback((listingId: string) => {
    return favorites.includes(listingId);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    showToast('Cleared all saved items', 'info');
  }, [showToast]);

  const getConversationMessages = useCallback((convId: string) => {
    return messagesMap[convId] || [];
  }, [messagesMap]);

  const sendMessage = useCallback((convId: string, text: string, isOffer = false, offerAmount?: number) => {
    if (!text.trim() && !isOffer) return;
    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      conversation_id: convId,
      sender_id: currentUser.id,
      text: text.trim(),
      created_at: new Date().toISOString(),
      is_offer: isOffer,
      offer_amount: offerAmount
    };

    setMessagesMap(prev => ({
      ...prev,
      [convId]: [...(prev[convId] || []), newMessage]
    }));

    setConversations(prev => prev.map(conv => {
      if (conv.id === convId) {
        const isBuyer = conv.buyer_id === currentUser.id;
        return {
          ...conv,
          last_message: isOffer ? `Offer made: ₹${offerAmount}` : text,
          last_message_time: new Date().toISOString(),
          unread_count_buyer: isBuyer ? conv.unread_count_buyer : conv.unread_count_buyer + 1,
          unread_count_seller: !isBuyer ? conv.unread_count_seller : conv.unread_count_seller + 1
        };
      }
      return conv;
    }));

    // Automated seller reply for interactive prototype fidelity if talking to another demo user
    const currentConv = conversations.find(c => c.id === convId);
    if (currentConv) {
      const recipientId = currentConv.buyer_id === currentUser.id ? currentConv.seller_id : currentConv.buyer_id;
      if (recipientId !== currentUser.id) {
        setTimeout(() => {
          const autoReplies = [
            "Sounds good! Let's meet at the Library square tomorrow around 4 PM.",
            "Yes, perfectly working condition. You can check it thoroughly before paying.",
            "Deal! I will keep it packed and ready at Hostel Block reception.",
            "Awesome, see you on campus!"
          ];
          const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
          const replyMsg: Message = {
            id: `msg_reply_${Date.now()}`,
            conversation_id: convId,
            sender_id: recipientId,
            text: randomReply,
            created_at: new Date().toISOString()
          };
          setMessagesMap(prev => ({
            ...prev,
            [convId]: [...(prev[convId] || []), replyMsg]
          }));
          setConversations(prev => prev.map(conv => {
            if (conv.id === convId) {
              return {
                ...conv,
                last_message: randomReply,
                last_message_time: new Date().toISOString(),
                unread_count_buyer: conv.buyer_id === currentUser.id ? conv.unread_count_buyer + 1 : conv.unread_count_buyer
              };
            }
            return conv;
          }));
        }, 1200);
      }
    }
  }, [currentUser.id, conversations]);

  const startOrGetConversation = useCallback((listingId: string, initialMessage?: string) => {
    const listing = listings.find(l => l.id === listingId);
    if (!listing) throw new Error('Listing not found');

    const existingConv = conversations.find(c => 
      c.listing_id === listingId && 
      ((c.buyer_id === currentUser.id && c.seller_id === listing.seller_id) || 
       (c.seller_id === currentUser.id && c.buyer_id === listing.seller_id))
    );

    if (existingConv) {
      setActiveConversationId(existingConv.id);
      if (initialMessage) {
        sendMessage(existingConv.id, initialMessage);
      }
      return existingConv;
    }

    const seller = availableUsers.find(u => u.id === listing.seller_id) || {
      id: listing.seller_id,
      name: listing.seller.name,
      avatar: listing.seller.avatar,
      college_name: listing.seller.college_name,
      verification_status: listing.seller.verification_status
    };

    const newConv: Conversation = {
      id: `conv_${Date.now()}`,
      buyer_id: currentUser.id,
      seller_id: listing.seller_id,
      listing_id: listing.id,
      listing: {
        id: listing.id,
        title: listing.title,
        price: listing.price,
        image: listing.images[0] || 'https://picsum.photos/seed/item/400/300',
        status: listing.status,
        location: listing.location
      },
      buyer: {
        id: currentUser.id,
        name: currentUser.name,
        avatar: currentUser.avatar,
        college_name: currentUser.college_name,
        verification_status: currentUser.verification_status
      },
      seller: {
        id: seller.id,
        name: seller.name,
        avatar: seller.avatar,
        college_name: seller.college_name || listing.seller.college_name,
        verification_status: seller.verification_status || 'verified'
      },
      last_message: initialMessage || 'Hi, is this item still available?',
      last_message_time: new Date().toISOString(),
      unread_count_buyer: 0,
      unread_count_seller: 1,
      status: 'active'
    };

    setConversations(prev => [newConv, ...prev]);
    setActiveConversationId(newConv.id);

    const firstMessage: Message = {
      id: `msg_${Date.now()}`,
      conversation_id: newConv.id,
      sender_id: currentUser.id,
      text: initialMessage || 'Hi, is this item still available?',
      created_at: new Date().toISOString()
    };
    setMessagesMap(prev => ({
      ...prev,
      [newConv.id]: [firstMessage]
    }));

    return newConv;
  }, [listings, conversations, currentUser, availableUsers, sendMessage]);

  const markConversationAsRead = useCallback((convId: string) => {
    setConversations(prev => prev.map(c => {
      if (c.id === convId) {
        const isBuyer = c.buyer_id === currentUser.id;
        return {
          ...c,
          unread_count_buyer: isBuyer ? 0 : c.unread_count_buyer,
          unread_count_seller: !isBuyer ? 0 : c.unread_count_seller
        };
      }
      return c;
    }));
  }, [currentUser.id]);

  const activeConversation = useMemo(() => {
    return conversations.find(c => c.id === activeConversationId) || null;
  }, [conversations, activeConversationId]);

  const createOrder = useCallback((listingId: string, paymentMethod: 'upi' | 'razorpay' | 'cash_on_pickup', transactionId?: string) => {
    const listing = listings.find(l => l.id === listingId);
    if (!listing) throw new Error('Listing not found');

    const pickupCode = Math.floor(1000 + Math.random() * 9000).toString();
    const newOrder: Order = {
      id: `ord_${Date.now()}`,
      order_number: `CM-${currentCollege.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      buyer_id: currentUser.id,
      seller_id: listing.seller_id,
      listing_id: listing.id,
      listing_title: listing.title,
      listing_image: listing.images[0] || '',
      amount: listing.price,
      platform_fee: 0,
      total_amount: listing.price,
      payment_method: paymentMethod,
      payment_status: paymentMethod === 'cash_on_pickup' ? 'pending' : 'paid',
      order_status: 'confirmed',
      pickup_location: listing.location,
      pickup_code: pickupCode,
      transaction_id: transactionId || (paymentMethod !== 'cash_on_pickup' ? `pay_rzp_${Date.now()}` : undefined),
      created_at: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    // Mark listing reserved/sold
    updateListingStatus(listing.id, 'sold');

    // Notify seller
    const sellerNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      user_id: listing.seller_id,
      type: 'order',
      title: 'Item Sold! 🎉',
      message: `${currentUser.name} purchased "${listing.title}" for ₹${listing.price}. Check Orders to complete pickup.`,
      link: '/orders',
      read: false,
      created_at: new Date().toISOString()
    };
    setNotifications(prev => [sellerNotif, ...prev]);

    showToast(`Order placed successfully! Pickup PIN: ${pickupCode}`, 'success');
    return newOrder;
  }, [listings, currentCollege.id, currentUser, updateListingStatus, showToast]);

  const completeOrderWithPickupCode = useCallback((orderId: string, code: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return false;
    if (order.pickup_code === code.trim()) {
      setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            order_status: 'completed',
            payment_status: 'paid',
            completed_at: new Date().toISOString()
          };
        }
        return o;
      }));
      showToast('Pickup verified and order completed!', 'success');
      return true;
    } else {
      showToast('Invalid Pickup PIN. Please check with the buyer.', 'error');
      return false;
    }
  }, [orders, showToast]);

  const submitReport = useCallback((reason: ReportReason, description: string, listingId?: string, reportedUserId?: string) => {
    const listing = listingId ? listings.find(l => l.id === listingId) : undefined;
    const newReport: Report = {
      id: `rep_${Date.now()}`,
      reporter_id: currentUser.id,
      reporter_name: currentUser.name,
      reported_user_id: reportedUserId || (listing ? listing.seller_id : undefined),
      listing_id: listingId,
      listing_title: listing ? listing.title : undefined,
      reason,
      description,
      status: 'pending',
      created_at: new Date().toISOString()
    };

    setReports(prev => [newReport, ...prev]);
    showToast('Report submitted for campus moderation review. Thank you for keeping CampusMart safe.', 'info');
  }, [currentUser, listings, showToast]);

  const resolveReport = useCallback((reportId: string, action: 'actioned' | 'dismissed', actionTakenNote?: string) => {
    setReports(prev => prev.map(r => {
      if (r.id === reportId) {
        return {
          ...r,
          status: action,
          action_taken: actionTakenNote || (action === 'actioned' ? 'Actioned by Campus Admin' : 'Dismissed after review')
        };
      }
      return r;
    }));
    showToast(`Report ${action === 'actioned' ? 'actioned' : 'dismissed'}`, 'info');
  }, [showToast]);

  const adminVerifyUser = useCallback((userId: string) => {
    setAvailableUsers(prev => prev.map(u => {
      if (u.id === userId) {
        return {
          ...u,
          verification_status: 'verified',
          verified_at: new Date().toISOString().split('T')[0]
        };
      }
      return u;
    }));
    showToast('Student verified by Admin', 'success');
  }, [showToast]);

  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllNotificationsAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  }, [showToast]);

  const unreadNotificationCount = useMemo(() => {
    return notifications.filter(n => !n.read && n.user_id === currentUser.id).length;
  }, [notifications, currentUser.id]);

  const resetFilter = useCallback(() => {
    setFilter({ ...defaultFilter, collegeId: currentCollegeId });
  }, [currentCollegeId]);

  const filteredListings = useMemo(() => {
    return listings.filter(item => {
      // College scoping: if filter is specific college, match it
      if (filter.collegeId !== 'all' && item.college_id !== filter.collegeId) {
        return false;
      }
      // Category filter
      if (filter.categoryId !== 'all' && item.category_id !== filter.categoryId) {
        return false;
      }
      // Status filter
      if (filter.status !== 'all' && item.status !== filter.status) {
        return false;
      }
      // Condition filter
      if (filter.condition && filter.condition !== 'all' && item.condition !== filter.condition) {
        return false;
      }
      // Price filters
      if (filter.minPrice !== undefined && item.price < filter.minPrice) {
        return false;
      }
      if (filter.maxPrice !== undefined && item.price > filter.maxPrice) {
        return false;
      }
      // Verified only
      if (filter.verifiedOnly && item.seller.verification_status !== 'verified') {
        return false;
      }
      // Negotiable only
      if (filter.negotiableOnly && !item.negotiable) {
        return false;
      }
      // Search query
      if (filter.searchQuery.trim()) {
        const q = filter.searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesCategory = item.category_name.toLowerCase().includes(q);
        const matchesLocation = item.location.toLowerCase().includes(q);
        const matchesTags = item.tags?.some(t => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesDesc && !matchesCategory && !matchesLocation && !matchesTags) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (filter.sortBy === 'newest') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      if (filter.sortBy === 'price_asc') {
        return a.price - b.price;
      }
      if (filter.sortBy === 'price_desc') {
        return b.price - a.price;
      }
      if (filter.sortBy === 'popular') {
        return (b.views + (b.favorites_count || 0) * 3) - (a.views + (a.favorites_count || 0) * 3);
      }
      // Recommended: active first, verified seller first, newest
      const aScore = (a.seller.verification_status === 'verified' ? 2 : 0) + (a.status === 'active' ? 5 : 0);
      const bScore = (b.seller.verification_status === 'verified' ? 2 : 0) + (b.status === 'active' ? 5 : 0);
      if (bScore !== aScore) return bScore - aScore;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [listings, filter]);

  const myListings = useMemo(() => {
    return listings.filter(item => item.seller_id === currentUserId);
  }, [listings, currentUserId]);

  const savedListings = useMemo(() => {
    return listings.filter(item => favorites.includes(item.id));
  }, [listings, favorites]);

  return (
    <MarketplaceContext.Provider value={{
      isAuthenticated,
      colleges,
      currentCollege,
      setCurrentCollegeId,
      currentUser,
      setCurrentUserId,
      availableUsers,
      updateCurrentUser,
      submitStudentVerification,
      login,
      loginWithDemo,
      loginWithGoogle,
      loginWithEmail,
      logout,
      categories,
      listings,
      myListings,
      savedListings,
      getListingById,
      createListing,
      updateListing,
      deleteListing,
      updateListingStatus,
      incrementListingViews,
      favorites,
      toggleFavorite,
      isFavorite,
      clearFavorites,
      conversations,
      activeConversation,
      setActiveConversationId,
      getConversationMessages,
      sendMessage,
      startOrGetConversation,
      markConversationAsRead,
      orders,
      createOrder,
      completeOrderWithPickupCode,
      reports,
      submitReport,
      resolveReport,
      adminVerifyUser,
      notifications,
      unreadNotificationCount,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      filter,
      setFilter,
      resetFilter,
      filteredListings,
      toast,
      showToast,
      dismissToast
    }}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
}
