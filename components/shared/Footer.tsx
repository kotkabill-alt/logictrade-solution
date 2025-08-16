import {
  LandingFooter,
  LandingFooterColumn,
  LandingFooterLink,
} from '@/components/landing';
import Image from 'next/image';
import Link from 'next/link';

const Footer = ({ className }: { className?: string }) => {
  return (
    <LandingFooter
      className={className}
      title="LogicTrade Solution"
      description="Полный цикл логистики для вашего бизнеса"
      withBackground
      variant="primary"
      footnote="© 2023 LogicTrade Solution. Все права защищены."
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
      <LandingFooterColumn title="Компания">
        <LandingFooterLink href="/about">О нас</LandingFooterLink>
        <LandingFooterLink href="/services">Услуги</LandingFooterLink>
        <LandingFooterLink href="/pricing">Тарифы</LandingFooterLink>
        <LandingFooterLink href="/testimonials">Отзывы</LandingFooterLink>
      </LandingFooterColumn>
      <LandingFooterColumn title="Контакты">
        <LandingFooterLink href="tel:+78001234567">
          +7 (800) 123-45-67
        </LandingFooterLink>
        <LandingFooterLink href="mailto:info@logictrade.com">
          info@logictrade.com
        </LandingFooterLink>
        <LandingFooterLink href="/contact">
          Москва, ул. Логистическая, 1
        </LandingFooterLink>
      </LandingFooterColumn>
      <LandingFooterColumn title="Информация">
        <LandingFooterLink href="/privacy">
          Политика конфиденциальности
        </LandingFooterLink>
        <LandingFooterLink href="/terms">
          Условия использования
        </LandingFooterLink>
        <LandingFooterLink href="/faq">FAQ</LandingFooterLink>
      </LandingFooterColumn>
    </LandingFooter>
  );
};

export default Footer;
