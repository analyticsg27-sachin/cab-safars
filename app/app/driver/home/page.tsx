'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, Crown, Search, MapPin, ChevronRight } from 'lucide-react';
import { useAppState } from '@/lib/app-state';
import AppShell from '@/components/app/AppShell';
import BottomNav from '@/components/app/BottomNav';
import AppHeader from '@/components/app/AppHeader';
import TripAlertBanner from '@/components/app/TripAlertBanner';
import AccountStatusBanner, { isFullyActive, LockedFeature } from '@/components/app/AccountStatusBanner';
import { useTranslation } from '@/lib/useTranslation';
import TripsService, { type Trip } from '@/lib/services/trips.service';
import AuthService, { toAppStatus } from '@/lib/services/auth.service';
import { isApiMode } from '@/lib/services';

export default function DriverHomePage() {
  const { state, dispatch } = useAppState();
  const router = useRouter();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('home');
  const [apiTrips, setApiTrips] = useState<Trip[]>([]);
  const user = state.currentUser;

  useEffect(() => {
    if (!state.isAuthenticated) router.push('/app');
  }, [state.isAuthenticated, router]);

  useEffect(() => {
    if (!state.isAuthenticated || !isApiMode()) return;
    // Refresh user state from server to pick up any status/docStatus changes since login
    AuthService.me().then((fresh) => {
      dispatch({
        type: 'UPDATE_USER',
        payload: {
          status: toAppStatus(fresh.status),
          docStatus: fresh.doc_status ?? 'none',
          docApprovedCount: fresh.doc_approved_count ?? 0,
          docTotalCount: fresh.doc_total_count ?? 0,
          isPremium: fresh.is_premium,
          premiumExpiry: fresh.premium_expires_at ?? undefined,
        },
      });
    }).catch(() => {});
    TripsService.getFeed({ page: 1, per_page: 5 })
      .then((r) => setApiTrips(r.data ?? []))
      .catch(() => {});
  }, [state.isAuthenticated]);

  function handleTab(tab: string) {
    setActiveTab(tab);
    if (tab === 'trips') router.push('/app/driver/trips');
    else if (tab === 'route') router.push('/app/driver/route');
    else if (tab === 'notifications') router.push('/app/notifications');
    else if (tab === 'profile') router.push('/app/profile');
  }

  if (!user) return null;

  const openTrips = isApiMode() ? apiTrips : state.trips.filter((t) => t.status === 'open');
  const nearbyTrips = isApiMode() ? apiTrips.slice(0, 3) : (openTrips as typeof state.trips).slice(0, 3);

  return (
    <AppShell>
      <TripAlertBanner role="driver" />
      <AccountStatusBanner user={user} />
      <div className="flex flex-col flex-1 overflow-hidden" style={{ backgroundColor: '#0D1117' }}>
        <AppHeader
          title="Cab Safars"
          isPremium={user.isPremium}
          showLangToggle
          rightAction={
            <button
              onClick={() => router.push('/app/notifications')}
              className="relative flex items-center justify-center w-9 h-9 rounded-full"
              style={{ backgroundColor: '#21262D' }}
            >
              <Bell size={18} style={{ color: '#F0F6FC' }} />
              {state.unreadNotifications > 0 && (
                <span
                  className="absolute top-0.5 right-0.5 w-4 h-4 flex items-center justify-center text-[9px] font-bold rounded-full"
                  style={{ backgroundColor: '#EF4444', color: '#fff' }}
                >
                  {state.unreadNotifications}
                </span>
              )}
            </button>
          }
        />

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Greeting */}
          <div
            className="rounded-2xl p-4"
            style={{ background: 'linear-gradient(135deg, #1C2128, #161B22)', border: '1px solid #30363D' }}
          >
            <p className="text-xs mb-0.5" style={{ color: '#8B949E' }}>{t('welcome_back')},</p>
            <p className="text-lg font-bold" style={{ color: '#F0F6FC' }}>{user.name}</p>
            <p className="text-xs mt-1" style={{ color: '#8B949E' }}>
              {user.vehicleType} · {user.city}
            </p>
          </div>

          {/* Premium upgrade */}
          {!user.isPremium && (
            <button
              onClick={() => router.push('/app/subscription')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all active:scale-95"
              style={{ background: 'linear-gradient(135deg, #F5A62322, #D4891E11)', border: '1px solid #F5A62344' }}
            >
              <Crown size={20} style={{ color: '#F5A623' }} />
              <div className="flex-1 text-left">
                <p className="text-sm font-semibold" style={{ color: '#F5A623' }}>{t('upgrade_premium')}</p>
                <p className="text-xs" style={{ color: '#8B949E' }}>{t('upgrade_subtext')}</p>
              </div>
              <ChevronRight size={16} style={{ color: '#F5A623' }} />
            </button>
          )}

          {/* Find trips + recent trips — locked for doc-pending users */}
          {!isFullyActive(user) ? <LockedFeature user={user} feature="browse and find trips" /> : <>

          {/* Find trips CTA */}
          <button
            onClick={() => router.push('/app/driver/trips')}
            className="w-full flex items-center gap-3 px-4 py-4 rounded-xl transition-all active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #2D6BE4, #1a4fc7)',
              boxShadow: '0 4px 20px rgba(45,107,228,0.3)',
            }}
          >
            <Search size={22} color="#fff" />
            <span className="text-base font-bold text-white">{t('browse_trips')}</span>
            <span
              className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: '#ffffff22', color: '#fff' }}
            >
              {openTrips.length}
            </span>
          </button>

          {/* Nearby trips */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold" style={{ color: '#F0F6FC' }}>{t('latest_trips')}</p>
              <button
                onClick={() => router.push('/app/driver/trips')}
                className="text-xs font-medium"
                style={{ color: '#F5A623' }}
              >
                {t('see_all')}
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {nearbyTrips.map((trip) => {
                const isPremium = isApiMode() ? (trip as Trip).is_premium_vendor : (trip as typeof state.trips[0]).isPremiumVendor;
                const fromCity  = isApiMode() ? (trip as Trip).from_city        : (trip as typeof state.trips[0]).fromCity;
                const toCity    = isApiMode() ? (trip as Trip).to_city          : (trip as typeof state.trips[0]).toCity;
                const vehicle   = isApiMode() ? (trip as Trip).vehicle_type     : (trip as typeof state.trips[0]).vehicleType;
                const date      = isApiMode() ? (trip as Trip).trip_date        : (trip as typeof state.trips[0]).tripDate;
                const fare      = isApiMode() ? (trip as Trip).expected_fare    : (trip as typeof state.trips[0]).expectedFare;
                const vendor    = isApiMode() ? (trip as Trip).vendor_name      : (trip as typeof state.trips[0]).vendorName;
                return (
                <button
                  key={trip.id}
                  onClick={() => router.push(`/app/driver/trip?id=${trip.id}`)}
                  className="w-full text-left p-4 rounded-xl transition-all active:scale-95"
                  style={{
                    backgroundColor: '#161B22',
                    border: `1px solid ${isPremium ? '#F5A62333' : '#30363D'}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} style={{ color: '#F5A623' }} />
                      <span className="text-sm font-semibold" style={{ color: '#F0F6FC' }}>
                        {fromCity} → {toCity}
                      </span>
                    </div>
                    {isPremium && (
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                        style={{ backgroundColor: '#F5A62322', color: '#F5A623' }}
                      >
                        {t('premium')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs" style={{ color: '#8B949E' }}>
                    <span>{vehicle}</span>
                    <span>•</span>
                    <span>{date}</span>
                    {fare != null && (
                      <>
                        <span>•</span>
                        <span style={{ color: '#22C55E' }}>₹{Number(fare).toLocaleString()}</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs mt-1.5" style={{ color: '#8B949E' }}>
                    {t('by_vendor')} {vendor}
                  </p>
                </button>
                );
              })}
            </div>
          </div>
          </>}
        </div>

        <BottomNav
          role="driver"
          activeTab={activeTab}
          onTabChange={handleTab}
          unreadNotifications={state.unreadNotifications}
        />
      </div>
    </AppShell>
  );
}
