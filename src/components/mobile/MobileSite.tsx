import React from 'react';
import { MobileAppearance } from './MobileAppearance';
import { MobileFooter } from './MobileFooter';
import { MobileGarage } from './MobileGarage';
import { MobileGroupRides } from './MobileGroupRides';
import { MobileHeader } from './MobileHeader';
import { MobileHero } from './MobileHero';
import { MobilePlaces } from './MobilePlaces';
import { MobileSocial } from './MobileSocial';

interface MobileSiteProps {
  onOpenDownload: () => void;
  onOpenPublicRides: () => void;
}

/** Phone layout (below `md`), following the 390px design. */
export const MobileSite: React.FC<MobileSiteProps> = ({ onOpenDownload, onOpenPublicRides }) => (
  <>
    <MobileHeader onOpenDownload={onOpenDownload} onOpenPublicRides={onOpenPublicRides} />
    <main>
      <MobileHero onOpenDownload={onOpenDownload} />
      <MobileGroupRides />
      <MobilePlaces onOpenDownload={onOpenDownload} />
      <MobileGarage onOpenDownload={onOpenDownload} />
      <MobileSocial />
      <MobileAppearance />
    </main>
    <MobileFooter onOpenDownload={onOpenDownload} />
  </>
);
