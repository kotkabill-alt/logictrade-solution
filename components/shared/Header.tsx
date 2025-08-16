import { LandingHeader, LandingHeaderMenuItem } from '@/components/landing';
import ThemeSwitch from '@/components/shared/ThemeSwitch';
import SearchButton from '@/components/search/SearchButton';
import { Button } from '@/components/shared/ui/button';
import Image from 'next/image';
import Link from 'next/link';

const Header = ({ className }: { className?: string }) => {
  return (
    <LandingHeader
      className={className}
      fixed
      withBackground
      variant="primary"
      logoComponent={
        <div className="flex items-center text-primary-900 dark:text-primary-100 gap-3">
          <Image
            src="/static/images/logo.png"
            alt="LogicTrade Solution logo"
            width={200}
            height={200}
            className="h-8 w-8 rounded-full"
          />
          LogicTrade Solution
        </div>
      }
    >
      <LandingHeaderMenuItem href="/about" label="О нас" />
      <LandingHeaderMenuItem href="/services" label="Услуги" />
      <LandingHeaderMenuItem href="/pricing" label="Тарифы" />
      <LandingHeaderMenuItem type="button">
        Получить консультацию
      </LandingHeaderMenuItem>

      <SearchButton />
      <ThemeSwitch />
    </LandingHeader>
  );
};

export default Header;
